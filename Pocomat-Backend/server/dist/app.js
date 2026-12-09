import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { timingSafeEqual } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { renderPageHead } from "./seo.js";
import { readFile } from "node:fs/promises";
import { extendedSchemas, schemas } from "./validation.js";
import { createCms } from "./cms.js";
import { createStore } from "./store.js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export function createApp(options = {}) {
    const app = express();
    app.disable("x-powered-by");
    const store = createStore(options.dataFile ||
        process.env.DATA_FILE ||
        path.join(root, "server/data/requests.json"));
    const origins = options.origins ||
        (process.env.APP_ORIGINS ||
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173,http://localhost:4000,http://127.0.0.1:4000,http://localhost:5174,http://127.0.0.1:5174").split(",");
    const adminToken = options.adminToken ?? process.env.ADMIN_TOKEN;
    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", "data:", "https:"],
                connectSrc: ["'self'"],
                frameSrc: ["'self'", "https://www.google.com"],
                upgradeInsecureRequests: null,
            },
        },
    }));
    app.use(cors({
        credentials: true,
        origin(origin, callback) {
            if (!origin || origins.includes(origin))
                return callback(null, true);
            return callback(new Error("Origin is not allowed"));
        },
    }));
    const cms = createCms({
        root,
        store,
        file: options.cmsFile ||
            process.env.CMS_FILE ||
            path.join(root, "server/data/content.json"),
        authFile: options.authFile ||
            process.env.AUTH_FILE ||
            path.join(root, "server/data/admin.json"),
        mediaDir: options.mediaDir ||
            process.env.MEDIA_DIR ||
            path.join(root, "server/data/uploads"),
        secureCookies: options.secureCookies ?? process.env.COOKIE_SECURE === "true",
        loginLimit: options.loginLimit,
        deliverOtp: options.deliverOtp,
    });
    app.use("/api/admin", cms.router);
    app.use("/uploads", cms.uploads);
    app.get("/api/content", async (_req, res) => {
        res.set("Cache-Control", "no-store");
        res.json(await cms.publicContent());
    });
    app.use(express.json({ limit: "24kb" }));
    app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: options.rateLimitMax ?? 20,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        message: {
            message: "Too many requests. Please try again in a few minutes.",
        },
    });
    const allSchemas = { ...schemas, ...extendedSchemas };
    for (const kind of Object.keys(allSchemas)) {
        app.post(`/api/${kind}`, limiter, async (req, res, next) => {
            const result = allSchemas[kind].safeParse(req.body);
            if (!result.success) {
                const errors = {};
                for (const issue of result.error.issues) {
                    const key = String(issue.path[0] || "form");
                    errors[key] = issue.message;
                }
                res
                    .status(400)
                    .json({ message: "Please check the form fields.", errors });
                return;
            }
            try {
                if (kind === "verification") {
                    res.set("Cache-Control", "no-store");
                    const file = options.certificatesFile || process.env.CERTIFICATES_FILE;
                    const content = await cms.db.get();
                    if (!file && !content.certificatesInitialized) {
                        res.status(503).json({
                            message: "Certificate records have not been imported. Please contact the academy for verification.",
                        });
                        return;
                    }
                    const records = (file ? JSON.parse(await readFile(file, "utf8")) : {});
                    for (const row of content.certificates) {
                        if (row.active)
                            records[row.certificateNumber] = { ...row };
                        else
                            delete records[row.certificateNumber];
                    }
                    const certificate = records[result.data.certificate
                        .trim()
                        .toUpperCase()];
                    if (!certificate) {
                        res.json({
                            success: true,
                            verified: false,
                            message: "No matching certificate was found. Please check the certificate number or contact the academy.",
                        });
                        return;
                    }
                    const publicFields = Object.fromEntries(["studentName", "course", "issuedAt", "certificateNumber"]
                        .filter((k) => typeof certificate[k] === "string")
                        .map((k) => [k, certificate[k]]));
                    res.json({
                        success: true,
                        verified: true,
                        certificate: publicFields,
                        message: `Certificate verified: ${publicFields.studentName || ""} — ${publicFields.course || ""}`,
                    });
                    return;
                }
                const record = await store.add(kind, result.data);
                res.status(201).json({ success: true, reference: record.id });
            }
            catch (error) {
                next(error);
            }
        });
    }
    app.get("/api/admin/requests", async (req, res, next) => {
        if (!adminToken) {
            res.status(503).json({
                message: "Request export is disabled. Set ADMIN_TOKEN on the server to enable it.",
            });
            return;
        }
        const header = req.get("authorization") || "";
        const value = header.startsWith("Bearer ") ? header.slice(7) : "";
        const expected = Buffer.from(adminToken);
        const received = Buffer.from(value);
        if (received.length !== expected.length ||
            !timingSafeEqual(received, expected)) {
            res.status(401).json({ message: "Authentication required." });
            return;
        }
        try {
            res.set("Cache-Control", "no-store");
            res.json({ requests: await store.list() });
        }
        catch (error) {
            next(error);
        }
    });
    app.use("/api", (_req, res) => res.status(404).json({ message: "API route not found." }));
    const adminDist = path.join(root, "admin/dist");
    app.use("/admin", express.static(adminDist, { index: false, redirect: false }));
    app.get(/^\/admin(?:-(?:ca|as|pd))?(?:\/.*)?$/, async (req, res, next) => {
        if (path.extname(req.path))
            return next();
        if (!existsSync(path.join(adminDist, "index.html"))) {
            res
                .status(503)
                .json({
                message: "Build the admin app with npm run build before starting production.",
            });
            return;
        }
        try {
            const html = await readFile(path.join(adminDist, "index.html"), "utf8");
            res
                .type("html")
                .send(renderPageHead(html, req.path, [], options.siteUrl || process.env.SITE_URL || "https://pocomat.com"));
        }
        catch (error) {
            next(error);
        }
    });
    const dist = path.join(root, "website/dist");
    if (existsSync(path.join(dist, "index.html"))) {
        app.use(express.static(dist, { index: false, redirect: false }));
        app.get("/{*path}", async (req, res, next) => {
            if (path.extname(req.path))
                return next();
            try {
                const [html, registry] = await Promise.all([
                    readFile(path.join(dist, "index.html"), "utf8"),
                    readFile(path.join(root, "website/src/seo/routes.json"), "utf8"),
                ]);
                const pages = JSON.parse(registry);
                const currentContent = await cms.db.get();
                for (const page of pages) {
                    const override = currentContent.pages[page.path];
                    if (override?.title)
                        page.title = override.title;
                }
                const normalized = req.path.toLowerCase().replace(/\/+$/, "") || "/";
                res
                    .status(pages.some((p) => p.path === normalized) ? 200 : 404)
                    .type("html")
                    .send(renderPageHead(html, req.path, pages, options.siteUrl || process.env.SITE_URL || "https://pocomat.com"));
            }
            catch (error) {
                next(error);
            }
        });
    }
    app.use((_req, res) => res.status(404).json({
        message: "Not found. Build the website with npm run build before starting production.",
    }));
    app.use((error, _req, res, _next) => {
        if (error.message === "Origin is not allowed") {
            res.status(403).json({ message: "Origin is not allowed." });
            return;
        }
        if (error.type === "entity.too.large") {
            res.status(413).json({ message: "Your message is too large." });
            return;
        }
        if (error instanceof SyntaxError && error.status === 400) {
            res.status(400).json({ message: "Invalid JSON body." });
            return;
        }
        console.error("Request handling failed:", error.message);
        res.status(500).json({
            message: "Your request could not be saved. Please try again.",
        });
    });
    return app;
}

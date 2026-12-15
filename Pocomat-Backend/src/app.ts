// Builds the Express app. Order matters:
// security headers -> CORS -> API routes -> built frontend -> error handler.
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadConfig, type Config } from "./config.js";
import { createAuth } from "./lib/auth.js";
import { createMailer, type SendMail } from "./lib/email.js";
import { createGate } from "./lib/gate.js";
import { createMediaStore } from "./lib/media.js";
import { createNotifier, createReceipt } from "./lib/notify.js";
import { renderPageHead, type PageMeta } from "./lib/seo.js";
import { buildOpenApiSpec } from "./lib/swagger.js";
import { CmsPage, Meta } from "./models/cms.js";
import { databaseReady } from "./db.js";
import { adminRouter, catalogue } from "./routes/admin.js";
import { resourceRouter, resources } from "./routes/resources.js";
import { statusRouter } from "./routes/status.js";
import { uploadRouter } from "./routes/upload.js";

export interface AppOptions {
  config?: Config;
  sendMail?: SendMail;
  clock?: () => number;
}

export function createApp(options: AppOptions = {}) {
  const config = options.config || loadConfig();
  const sendMail = options.sendMail || createMailer(config);
  const auth = createAuth({
    sendMail,
    secure: config.cookie.secure,
    sameSite: config.cookie.sameSite,
    clock: options.clock,
  });
  const gate = createGate(auth);
  const media = createMediaStore(config);
  const notify = createNotifier(sendMail);
  const receipt = createReceipt(sendMail, config.siteUrl);

  const app = express();
  app.disable("x-powered-by");
  if (config.trustProxy) app.set("trust proxy", config.trustProxy);
  app.use(
    helmet({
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
    }),
  );
  // Only the listed websites may call the API from a browser. Requests with no
  // Origin header (curl, server-to-server, same-page loads) are allowed.
  app.use(
    cors({
      credentials: true,
      origin(origin, callback) {
        if (!origin || config.origins.includes(origin)) return callback(null, true);
        return callback(Object.assign(new Error("Origin is not allowed"), { status: 403 }));
      },
    }),
  );

  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: config.formLimit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again in a few minutes." },
  });

  // Status checks get their own limit, so checking does not use up the form limit.
  const statusLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: config.formLimit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again in a few minutes." },
  });

  app.use(
    "/uploads",
    express.static(config.mediaDir, {
      index: false,
      dotfiles: "deny",
      setHeaders(res, file) {
        if (file.endsWith(".pdf")) res.setHeader("Content-Disposition", "attachment");
      },
    }),
  );
  // Health check: 200 when the database is connected, 503 when it is not.
  app.get("/api/health", (_req, res) => {
    const ok = databaseReady();
    res.status(ok ? 200 : 503).json({ status: ok ? "ok" : "error", database: ok ? "connected" : "disconnected" });
  });
  // Interactive OpenAPI / Swagger UI (enabled in dev; set ENABLE_SWAGGER=true in production if needed).
  if (config.enableSwagger) {
    const openApiSpec = buildOpenApiSpec();
    app.get("/api/docs.json", (_req, res) => {
      res.json(openApiSpec);
    });
    app.use(
      "/api/docs",
      swaggerUi.serve,
      swaggerUi.setup(openApiSpec, {
        customSiteTitle: "Pocomat API Docs",
        swaggerOptions: {
          withCredentials: true,
          persistAuthorization: true,
        },
      }),
    );
  }
  // Without a database no API call can work: answer at once with a clear message.
  app.use("/api", (_req, res, next) => {
    if (databaseReady()) return next();
    res.status(503).json({ message: "The database is not connected. Please try again in a moment." });
  });
  app.use("/api/admin", adminRouter({ auth, gate, media, loginLimit: config.loginLimit }));
  app.use("/api/upload", uploadRouter({ gate, media }));
  app.use("/api/status", statusRouter({ limiter: statusLimiter }));

  // Page text that admins changed in the page editor, for the public website.
  app.get("/api/content", async (_req, res) => {
    res.set("Cache-Control", "no-store");
    const [pages, meta] = await Promise.all([
      CmsPage.find().lean(),
      Meta.findById("cms").lean<{ revision: number }>(),
    ]);
    res.json({
      revision: meta?.revision || 0,
      pages: Object.fromEntries(
        pages.map((p: any) => {
          const fields = Object.fromEntries((p.fields || []).map((f: any) => [f.id, f.value]));
          const page = catalogue.find((c) => c.path === p.path);
          return [
            p.path,
            {
              title: p.title || undefined,
              fields,
              targets: Object.fromEntries(
                (page?.fields || [])
                  .filter((f) => Object.hasOwn(fields, f.id))
                  .map((f) => [f.id, { selector: f.selector, attribute: f.attribute }]),
              ),
            },
          ];
        }),
      ),
    });
  });

  for (const def of resources)
    app.use("/api/" + def.key, resourceRouter(def, { gate, notify, receipt, formLimiter, media }));

  app.use("/api", (_req, res) => res.status(404).json({ message: "API route not found." }));

  // Production: serve the built admin panel and website from ../frontend.
  const adminDist = path.join(config.frontendDir, "admin/dist");
  const websiteDist = path.join(config.frontendDir, "website/dist");
  const routesFile = path.join(config.frontendDir, "website/src/seo/routes.json");
  app.use("/admin", express.static(adminDist, { index: false, redirect: false }));
  app.get(/^\/admin(?:-(?:ca|as|pd))?(?:\/.*)?$/, async (req, res, next) => {
    if (path.extname(req.path)) return next();
    if (!existsSync(path.join(adminDist, "index.html")))
      return void res.status(503).json({ message: "Build the admin app (npm run build in frontend) first." });
    const html = await readFile(path.join(adminDist, "index.html"), "utf8");
    res.type("html").send(renderPageHead(html, req.path, [], config.siteUrl));
  });
  if (existsSync(path.join(websiteDist, "index.html"))) {
    app.use(express.static(websiteDist, { index: false, redirect: false }));
    app.get("/{*path}", async (req, res, next) => {
      if (path.extname(req.path)) return next();
      const [html, registry, overrides] = await Promise.all([
        readFile(path.join(websiteDist, "index.html"), "utf8"),
        readFile(routesFile, "utf8"),
        // Page titles changed in the admin (skipped while the database is down).
        databaseReady() ? CmsPage.find({ title: { $nin: ["", null] } }).select("path title").lean() : [],
      ]);
      const pages = JSON.parse(registry) as PageMeta[];
      for (const page of pages) {
        const override = overrides.find((o: any) => o.path === page.path) as any;
        if (override?.title) page.title = override.title;
      }
      const normalized = req.path.toLowerCase().replace(/\/+$/, "") || "/";
      res
        .status(pages.some((p) => p.path === normalized) ? 200 : 404)
        .type("html")
        .send(renderPageHead(html, req.path, pages, config.siteUrl));
    });
  }
  app.use((_req, res) => res.status(404).json({ message: "Not found." }));

  app.use(
    (
      error: Error & { status?: number; type?: string },
      _req: Request,
      res: Response,
      _next: NextFunction,
    ) => {
      if (error.type === "entity.too.large")
        return void res.status(413).json({ message: "The request is too large." });
      if (error instanceof SyntaxError && error.status === 400)
        return void res.status(400).json({ message: "Invalid JSON body." });
      if (error.status && error.status < 500)
        return void res.status(error.status).json({ message: error.message });
      if (error.status && error.status < 600) {
        console.error("Request failed:", error.message);
        return void res.status(error.status).json({ message: error.message });
      }
      console.error("Request failed:", error);
      res.status(500).json({ message: "Something went wrong on the server. Please try again." });
    },
  );
  return { app, auth, config };
}

import { randomBytes, randomInt, createHash, timingSafeEqual, } from "node:crypto";
import { jsonStore } from "./json-store.js";
import nodemailer from "nodemailer";
export async function createAccount(file, email, sections) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new Error("Enter a valid email address.");
    if (!sections.length ||
        sections.some((s) => !["academy", "study", "devineers"].includes(s)))
        throw new Error("Choose academy, study, devineers or all.");
    const db = jsonStore(file, () => ({ accounts: [] }));
    return db.update((data) => {
        const account = {
            email: email.trim().toLowerCase(),
            sections: [...new Set(sections)],
        };
        const existing = data.accounts.find((a) => a.email === account.email);
        if (existing)
            existing.sections = account.sections;
        else
            data.accounts.push(account);
        return account;
    });
}
export const deliverOtp = async (email, code, section) => {
    if (process.env.SMTP_HOST) {
        const port = Number(process.env.SMTP_PORT || 587);
        const transport = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port,
            secure: port === 465,
            requireTLS: port !== 465,
            auth: process.env.SMTP_USER
                ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
                : undefined,
            connectionTimeout: 10000,
            socketTimeout: 15000,
        });
        await transport.sendMail({
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: email,
            subject: "Pocomat admin sign-in code",
            text: `Your ${section} admin sign-in code is ${code}. It expires in 5 minutes. Do not share it.`,
        });
        return "email";
    }
    if (process.env.NODE_ENV === "production")
        throw Object.assign(new Error("Email delivery is not configured. Set the SMTP settings on the server."), { status: 503 });
    console.log(`[Pocomat development OTP] ${section} | ${email} | ${code} (expires in 5 minutes)`);
    return "console";
};
export function createAuth(file, secure = false, deliver = deliverOtp, clock = Date.now) {
    const sessions = new Map(), pending = new Map();
    const digest = (s) => createHash("sha256").update(s).digest("hex"), key = (email, section) => section + ":" + email.toLowerCase();
    const cookie = (token, maxAge) => `pocomat_admin=${token}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
    const accounts = jsonStore(file, () => ({
        accounts: [],
    }));
    function purge() {
        for (const [k, v] of pending)
            if (v.expires < clock())
                pending.delete(k);
        for (const [k, v] of sessions)
            if (v.expires < clock())
                sessions.delete(k);
    }
    return {
        cookie,
        async configured(section) {
            return (await accounts.get()).accounts.some((a) => !section || a.sections.includes(section));
        },
        async request(email, section) {
            purge();
            const account = (await accounts.get()).accounts.find((a) => a.email === email.toLowerCase() && a.sections.includes(section));
            if (!account)
                return null;
            const id = key(email, section), previous = pending.get(id);
            if (previous && clock() - previous.sentAt < 60000)
                throw Object.assign(new Error("Please wait 60 seconds before requesting another code."), { status: 429 });
            const code = String(randomInt(100000, 1000000));
            const delivery = await deliver(account.email, code, section);
            pending.set(id, {
                hash: digest(code),
                expires: clock() + 5 * 60 * 1000,
                attempts: 0,
                sentAt: clock(),
                delivery,
            });
            return { delivery };
        },
        async verify(email, section, code) {
            purge();
            const id = key(email, section), challenge = pending.get(id);
            if (!challenge)
                return null;
            challenge.attempts++;
            if (challenge.attempts > 5) {
                pending.delete(id);
                return null;
            }
            if (!timingSafeEqual(Buffer.from(challenge.hash), Buffer.from(digest(code))))
                return null;
            pending.delete(id);
            const account = (await accounts.get()).accounts.find((a) => a.email === email.toLowerCase() && a.sections.includes(section));
            if (!account)
                return null;
            const token = randomBytes(32).toString("hex"), session = {
                email: account.email,
                section,
                csrf: randomBytes(24).toString("hex"),
                expires: clock() + 8 * 60 * 60 * 1000,
            };
            sessions.set(digest(token), session);
            return { token, ...session };
        },
        async session(header) {
            purge();
            const token = (header || "")
                .split(";")
                .map((s) => s.trim())
                .find((s) => s.startsWith("pocomat_admin="))
                ?.slice(14);
            if (!token)
                return null;
            const session = sessions.get(digest(token));
            if (!session)
                return null;
            const account = (await accounts.get()).accounts.find((a) => a.email === session.email && a.sections.includes(session.section));
            if (!account) {
                sessions.delete(digest(token));
                return null;
            }
            return session;
        },
        logout(header) {
            const token = (header || "")
                .split(";")
                .map((s) => s.trim())
                .find((s) => s.startsWith("pocomat_admin="))
                ?.slice(14);
            if (token)
                sessions.delete(digest(token));
        },
    };
}

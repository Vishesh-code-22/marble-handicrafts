// lib/auth/session.ts
import { createHash, randomBytes } from "node:crypto";

export const SESSION_COOKIE = "sessionId";

export function generateSessionToken(): string {
    return randomBytes(32).toString("hex");
}

export function hashSessionToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}

// generateSessionToken() produces exactly 64 lowercase hex characters
export function isWellFormedSessionToken(value: unknown): value is string {
    return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

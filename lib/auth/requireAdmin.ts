// lib/auth/requireAdmin.ts
import "server-only";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";
import Session from "@/models/Session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import {
    SESSION_COOKIE,
    hashSessionToken,
    isWellFormedSessionToken,
} from "./session";
import { connection } from "next/server";

// Returns the admin's id, or null. Route handlers use this and answer 401.
export const getAdminId = cache(async (): Promise<string | null> => {
    await connection();
    // Get the token from the cookie
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    // Check if token is well formed
    if (!isWellFormedSessionToken(token)) return null;

    await connectDB();
    // Hash the original token and search in db, expiresAt date (time in ms) should be more than current
    const session = await Session.findOne({
        sessionId: hashSessionToken(token),
        expiresAt: { $gt: new Date() },
    })
        .select("adminId")
        .lean();
    if (!session) return null;

    // a deleted admin shouldn't keep working on an old session
    const adminExists = await Admin.exists({ _id: session.adminId });
    // If admin exists send admin id, if not send null
    return adminExists ? String(session.adminId) : null;
});

// Pages use this: redirects to the login page if there's no valid session.
export async function requireAdmin() {
    const adminId = await getAdminId();
    // if token is not right or admin is not found redirect to login page
    if (!adminId) redirect("/admin/login");
    return adminId;
}

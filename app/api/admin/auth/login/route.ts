import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/utils/response";
import { validateRequest } from "@/lib/utils/validateRequest";
import { isNonEmptyString, isValidEmail } from "@/lib/utils/validation";
import Admin from "@/models/Admin";
import Session from "@/models/Session";
import argon2 from "argon2";
import { NextResponse } from "next/server";
import { randomBytes, createHash } from "node:crypto";

// Generate the token you give to the client (cookie)
export function generateSessionToken(): string {
    return randomBytes(32).toString("hex"); // 256 bits
}

// Hash it before storing in the DB
export function hashSessionToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}

export async function POST(request: Request) {
    // !! WILL COME BACK TO THIS !! There shouldn't be two sessions on the same device
    const result = await validateRequest(request);

    if (!result.success) {
        return result.response;
    }

    const { email, password } = result.data;

    if (!isNonEmptyString(email)) {
        return errorResponse("email must be a non-empty string.", 400);
    }

    if (!isNonEmptyString(password)) {
        return errorResponse("password must be a non-empty string.", 400);
    }

    if (!isValidEmail(email)) {
        return errorResponse("Email format must be valid.", 400);
    }
    try {
        await connectDB();

        const normalizedEmail = email.trim().toLowerCase();
        const admin = await Admin.findOne({ email: normalizedEmail });

        if (!admin) {
            return errorResponse("Invalid email or password", 401);
        }

        const isPasswordValid = await argon2.verify(admin.password, password);

        if (!isPasswordValid) {
            return errorResponse("Invalid email or password", 401);
        }

        const sessionId = generateSessionToken();

        const hashedId = hashSessionToken(sessionId);
        // Put hashedId into db along with admin Id and expiredAt time
        const session = await Session.create({
            sessionId: hashedId,
            adminId: admin._id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });
        // Send a HTTP only cookie in the response with the original sessionId

        const response = NextResponse.json({ success: true });

        response.cookies.set("sessionId", sessionId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            expires: session.expiresAt,
        });

        return response;
    } catch (error) {
        console.error("Admin login error", error);
        return errorResponse("Something went wrong", 500);
    }
}

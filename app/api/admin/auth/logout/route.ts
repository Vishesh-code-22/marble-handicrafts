import { getAdminId } from "@/lib/auth/requireAdmin";
import { errorResponse } from "@/lib/utils/response";
import Session from "@/models/Session";
import { NextResponse } from "next/server";

export async function POST() {
    // Check if user is logged in
    const adminId = await getAdminId();

    if (!adminId) {
        return errorResponse("Unauthorized", 400);
    }

    try {
        // Take the admin id from getAdminId and delete the session
        await Session.findOneAndDelete({ adminId });

        // Expire the cookie
        const response = NextResponse.json({ ok: true });
        response.cookies.delete("sessionId");
        return response;
    } catch (error) {
        console.error(error);
        return errorResponse("Couldn't logout", 500);
    }
}

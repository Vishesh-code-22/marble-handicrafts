// proxy.ts  (project root, next to app/)
import { isWellFormedSessionToken, SESSION_COOKIE } from "@/lib/auth/session";
import { type NextRequest, NextResponse } from "next/server";

// Optimistic check only: runs before anything renders. The real check is the DB lookup.
export function proxy(request: NextRequest) {
    if (request.nextUrl.pathname.startsWith("/admin/login")) {
        return NextResponse.next();
    }
    console.log("Hello");
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (!isWellFormedSessionToken(token)) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/admin", "/admin/:path*"],
};

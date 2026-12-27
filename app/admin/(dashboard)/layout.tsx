// app/admin/(dashboard)/layout.tsx
import AdminShell from "@/components/admin/AdminShell";
import Authed from "@/components/admin/Authed";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

export const metadata: Metadata = {
    title: "Admin",
    robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<AuthLoading />}>
            <Authed>
                <AdminShell>{children}</AdminShell>
            </Authed>
        </Suspense>
    );
}

// The only thing in the static shell: no admin content at all.
function AuthLoading() {
    return (
        <div
            role="status"
            aria-label="Loading"
            className="grid min-h-screen place-items-center bg-marble"
        >
            <span className="size-8 animate-spin rounded-full border-2 border-stone border-t-bronze" />
        </div>
    );
}

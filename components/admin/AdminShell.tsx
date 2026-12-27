// components/admin/AdminShell.tsx
"use client";

import { LogOut, Mail, Menu, Package, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

const NAV_LINKS = [
    { href: "/admin/enquiries", label: "Enquiries", icon: Mail },
    { href: "/admin/products", label: "Products", icon: Package },
];

export default function AdminShell({ children }: { children: ReactNode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!menuOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [menuOpen]);

    return (
        <div className="min-h-screen bg-marble">
            {/* desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-surface-container-low lg:block">
                <SidebarContent />
            </aside>

            {/* mobile top bar */}
            <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-marble/80 px-space-sm shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:hidden">
                <span className="text-label-lg font-bold uppercase text-on-surface">
                    Marble Handicrafts
                </span>
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={menuOpen}
                    className="-mr-2 grid size-10 place-items-center rounded-lg text-on-surface transition-colors hover:bg-surface-container-high"
                >
                    <Menu className="size-6" aria-hidden="true" />
                </button>
            </header>

            {/* mobile drawer */}
            {menuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                        className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
                    />
                    <aside className="relative h-full w-64 max-w-[85%] bg-surface-container-low shadow-xl">
                        <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            aria-label="Close menu"
                            className="absolute right-2 top-2 grid size-10 place-items-center rounded-lg text-on-surface-variant hover:bg-surface-container-high"
                        >
                            <X className="size-5" aria-hidden="true" />
                        </button>
                        <SidebarContent onNavigate={() => setMenuOpen(false)} />
                    </aside>
                </div>
            )}

            <div className="lg:pl-64">
                <main className="px-space-sm py-space-md pb-space-xl md:px-gutter lg:px-margin">
                    {children}
                </main>
            </div>
        </div>
    );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const router = useRouter();
    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleLogout() {
        setLoggingOut(true);
        setError(null);
        try {
            const res = await fetch("/api/admin/auth/logout", {
                method: "POST",
            });
            if (!res.ok) throw new Error("logout failed");
            router.replace("/admin/login");
            router.refresh();
        } catch {
            setError("Could not log out. Please try again.");
            setLoggingOut(false);
        }
    }

    return (
        <div className="flex h-full flex-col gap-space-md py-space-md">
            <div className="px-space-md pr-12 text-headline-sm font-bold text-primary lg:pr-space-md">
                Marble Handicrafts Admin
            </div>

            <nav
                aria-label="Admin"
                className="flex flex-1 flex-col gap-space-xs px-space-sm"
            >
                {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                    const active = pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={onNavigate}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-lg px-space-sm py-3 transition-colors lg:py-space-xs ${
                                active
                                    ? "bg-primary-container font-semibold text-on-primary"
                                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                            }`}
                        >
                            <Icon className="size-5" aria-hidden="true" />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            <div className="px-space-sm">
                {error && (
                    <p
                        role="alert"
                        className="px-space-sm pb-2 text-label-md text-error"
                    >
                        {error}
                    </p>
                )}
                <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-space-sm py-3 text-left text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface disabled:opacity-60 lg:py-space-xs"
                >
                    <LogOut className="size-5" aria-hidden="true" />
                    {loggingOut ? "Logging out..." : "Logout"}
                </button>
            </div>
        </div>
    );
}

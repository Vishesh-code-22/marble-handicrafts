import AdminLoginForm from "@/components/admin/AdminLoginForm";
import Container from "@/components/Container";
import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Admin Login",
    robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
    return (
        <Container className="bg-marble">
            <section className="flex items-center justify-center py-space-lg md:py-space-xl">
                <div className="grid w-full max-w-5xl grid-cols-1 items-stretch gap-gutter lg:grid-cols-12">
                    {/* brand panel, desktop only */}
                    <aside className="hidden flex-col justify-between gap-space-lg rounded-xl bg-primary-container p-space-lg text-on-primary shadow-xl lg:col-span-5 lg:flex">
                        <div className="flex flex-col gap-space-sm">
                            <span className="text-label-md uppercase tracking-widest text-secondary-fixed-dim">
                                Est. 1975 • Jaipur
                            </span>
                            <h2 className="text-headline-lg text-on-primary">
                                Artisanal Heritage, Curated.
                            </h2>
                            <p className="text-body-md text-primary-fixed-dim">
                                Secure administrative access for managing
                                bespoke marble sculptures, gallery collections,
                                and client enquiries.
                            </p>
                            <div className="relative z-10 my-space-md rounded-lg overflow-hidden shadow-md aspect-[4/3]">
                                <Image
                                    alt="Lotus"
                                    className="w-full h-full object-cover"
                                    fill
                                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCwHmJHXdbjlPniAY1nmfmTcQfFawhTb022sbeKya9d4HU_xGHbvj1o186av3Kcj5z0_LrjxR6-A6MKnA1rKg07sLiXpiEucjfZUiSzISyyrm2TnhJlotFgEW81WqxU5TQnwS8lfBkQj_1C_LS3UWQHpq4JRlERQkBodbkn2fVxKwsF6wYBYwT1hDkOBWYfMEJy1urQ6OWtQkv9OWNNHCAUfxBAi116JGVBu-d1X2J"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-space-xs">
                            <ShieldCheck
                                className="size-[18px] text-secondary-fixed-dim"
                                aria-hidden="true"
                            />
                            <span className="text-label-md text-primary-fixed">
                                Secure Session
                            </span>
                        </div>
                    </aside>

                    {/* form card */}
                    <div className="flex flex-col justify-center rounded-xl bg-surface-container-lowest p-space-md shadow-md md:p-space-lg lg:col-span-7">
                        <div className="mx-auto flex w-full max-w-md flex-col gap-space-md">
                            <div className="flex flex-col gap-space-xs">
                                <div className="flex items-center gap-space-xs">
                                    <span
                                        className="size-2 rounded-full bg-secondary"
                                        aria-hidden="true"
                                    />
                                    <span className="text-label-lg uppercase text-secondary">
                                        Administrative Access
                                    </span>
                                </div>
                                <h1 className="text-headline-sm text-on-surface">
                                    Marble Handicrafts — Admin Portal
                                </h1>
                                <p className="text-body-md text-on-surface-variant">
                                    Enter your credentials to access the
                                    management console.
                                </p>
                            </div>

                            <AdminLoginForm />
                        </div>
                    </div>
                </div>
            </section>
        </Container>
    );
}

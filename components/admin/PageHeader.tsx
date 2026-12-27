// components/admin/PageHeader.tsx
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type PageHeaderProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    back?: { href: string; label: string };
    actions?: ReactNode;
};

export default function PageHeader({
    eyebrow,
    title,
    description,
    back,
    actions,
}: PageHeaderProps) {
    return (
        <section className="flex flex-col justify-between gap-space-sm pb-space-md md:flex-row md:items-end">
            <div className="flex min-w-0 flex-col gap-1">
                {back && (
                    <Link
                        href={back.href}
                        className="mb-1 inline-flex w-fit items-center gap-1 text-label-md uppercase tracking-widest text-on-surface-variant transition-colors hover:text-on-surface"
                    >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                        {back.label}
                    </Link>
                )}
                {eyebrow && (
                    <span className="text-label-lg uppercase tracking-widest text-secondary">
                        {eyebrow}
                    </span>
                )}
                <h1 className="break-words text-headline-lg-mobile text-on-surface md:text-headline-lg">
                    {title}
                </h1>
                {description && (
                    <p className="text-body-lg text-on-surface-variant">
                        {description}
                    </p>
                )}
            </div>
            {actions && (
                <div className="flex shrink-0 items-center">{actions}</div>
            )}
        </section>
    );
}

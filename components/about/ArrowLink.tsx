import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

type ArrowLinkProps = {
    href: string;
    external?: boolean;
    children: ReactNode;
};

const styles =
    "inline-flex items-center gap-space-xs rounded-lg bg-secondary-fixed-dim px-6 py-3.5 text-label-lg uppercase text-on-secondary-fixed transition-colors hover:bg-secondary-container";

export default function ArrowLink({
    href,
    external = false,
    children,
}: ArrowLinkProps) {
    const content = (
        <>
            <span>{children}</span>
            <ArrowRight size={18} aria-hidden="true" />
        </>
    );

    // external links (WhatsApp) open in a new tab, internal ones use next/link
    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles}
            >
                {content}
            </a>
        );
    }
    return (
        <Link href={href} className={styles}>
            {content}
        </Link>
    );
}

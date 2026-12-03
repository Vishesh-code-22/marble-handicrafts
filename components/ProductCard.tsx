import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
    name: string;
    slug: string;
    category: string;
    photo?: string;
};

// "hindu-gods" -> "Hindu Gods"
export function formatCategory(slug: string) {
    return slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export default function ProductCard({
    name,
    slug,
    category,
    photo,
}: ProductCardProps) {
    return (
        <Link
            href={`/products/${slug}`}
            className="group flex w-full flex-col rounded-xl bg-primary-container p-space-sm shadow-md transition-transform duration-300 hover:-translate-y-1"
        >
            <div className="relative mb-space-sm aspect-4/5 w-full overflow-hidden rounded-lg bg-surface-container-highest">
                {photo && (
                    <Image
                        src={photo}
                        alt={name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
            </div>

            <div className="flex items-end justify-between gap-2 px-1 pb-1">
                <div className="min-w-0">
                    <p className="mb-1 text-label-md uppercase tracking-wider text-secondary-fixed-dim">
                        {formatCategory(category)}
                    </p>
                    <h2 className="truncate text-headline-sm text-on-primary">
                        {name}
                    </h2>
                </div>

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-5 shrink-0 text-on-primary-container transition-colors group-hover:text-secondary-fixed-dim"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </div>
        </Link>
    );
}

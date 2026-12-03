import Container from "@/components/Container";
import ProductCard, { formatCategory } from "@/components/ProductCard";
import connectDB from "@/lib/mongodb";
import Product, { CATEGORIES } from "@/models/Product";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

type SearchParams = Promise<{ category?: string }>;

export default function ProductsPage({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    return (
        <Container className="bg-marble">
            {/* static shell: prerendered, shows instantly */}
            <section className="w-full pt-space-lg pb-space-md">
                <div className="grid grid-cols-1 items-end gap-gutter lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <p className="mb-space-xs text-label-lg uppercase tracking-widest text-secondary">
                            Sacred Sculptures · Makrana Marble
                        </p>
                        <h1 className="text-headline-lg-mobile text-on-surface md:text-headline-lg">
                            Marble Sculptures
                        </h1>
                    </div>
                    <div className="lg:col-span-4">
                        <p className="text-body-md text-on-surface-variant">
                            Hand-carved in Jaipur by master artisans using
                            luminous Makrana white marble. Each piece balances
                            classical iconography with serene, gallery-grade
                            proportions.
                        </p>
                    </div>
                </div>
            </section>

            <Suspense fallback={<ProductsSkeleton />}>
                <ProductsContent searchParams={searchParams} />
            </Suspense>
        </Container>
    );
}

async function ProductsContent({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    await connection();
    // awaiting searchParams first is what makes this run at request time
    const { category } = await searchParams;

    // only accept real categories; anything else shows all products
    const activeCategory = CATEGORIES.find((c) => c === category);

    await connectDB();
    const products = await Product.find(
        activeCategory
            ? { isActive: true, category: activeCategory }
            : { isActive: true },
    ).lean();

    return (
        <>
            <section className="w-full pb-space-lg">
                <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-center">
                    <nav
                        aria-label="Filter by category"
                        className="flex flex-wrap items-center gap-2"
                    >
                        <FilterPill href="/products" active={!activeCategory}>
                            All
                        </FilterPill>
                        {CATEGORIES.map((c) => (
                            <FilterPill
                                key={c}
                                href={`/products?category=${c}`}
                                active={c === activeCategory}
                            >
                                {formatCategory(c)}
                            </FilterPill>
                        ))}
                    </nav>

                    <span className="text-label-md text-on-surface-variant">
                        {products.length}{" "}
                        {products.length === 1 ? "Sculpture" : "Sculptures"}
                    </span>
                </div>
            </section>

            <section className="w-full pb-space-xl">
                {products.length === 0 ? (
                    <p className="text-body-md text-on-surface-variant">
                        No sculptures in this category yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <ProductCard
                                key={product.slug}
                                name={product.name}
                                slug={product.slug}
                                category={product.category}
                                photo={product.photos?.[0]}
                            />
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}

function FilterPill({
    href,
    active,
    children,
}: {
    href: string;
    active: boolean;
    children: React.ReactNode;
}) {
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-label-lg uppercase transition-all ${
                active
                    ? "bg-secondary-container text-on-secondary-fixed shadow-sm"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
            }`}
        >
            {children}
        </Link>
    );
}

function ProductsSkeleton() {
    return (
        <section className="w-full pb-space-xl">
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="aspect-4/5 animate-pulse rounded-xl bg-surface-container-high"
                    />
                ))}
            </div>
        </section>
    );
}

import Container from "@/components/Container";
import ProductCard, { formatCategory } from "@/components/ProductCard";
import EnquiryPanel from "@/components/product/EnquiryPanel";
import ProductGallery from "@/components/product/ProductGallary";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

type Params = Promise<{ slug: string }>;

export default function ProductPage({ params }: { params: Params }) {
    return (
        <Suspense fallback={<ProductSkeleton />}>
            <ProductDetail params={params} />
        </Suspense>
    );
}

async function ProductDetail({ params }: { params: Params }) {
    await connection();
    const { slug } = await params; // request-time data, so everything below runs per request

    await connectDB();
    const product = await Product.findOne({ slug, isActive: true }).lean();
    if (!product) notFound();

    const related = await Product.find({
        category: product.category,
        isActive: true,
        _id: { $ne: product._id },
    })
        .limit(3)
        .lean();

    const categoryLabel = formatCategory(product.category);

    return (
        <>
            <Container className="bg-marble">
                <section className="w-full pb-space-lg pt-space-lg">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-space-md flex flex-wrap items-center gap-2 text-label-md text-on-surface-variant"
                    >
                        <Link
                            href="/"
                            className="transition-colors hover:text-on-surface"
                        >
                            Home
                        </Link>
                        <span className="text-outline">/</span>
                        <Link
                            href="/products"
                            className="transition-colors hover:text-on-surface"
                        >
                            Products
                        </Link>
                        <span className="text-outline">/</span>
                        <Link
                            href={`/products?category=${product.category}`}
                            className="transition-colors hover:text-on-surface"
                        >
                            {categoryLabel}
                        </Link>
                        <span className="text-outline">/</span>
                        <span className="font-semibold text-on-surface">
                            {product.name}
                        </span>
                    </nav>

                    <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            <ProductGallery
                                photos={product.photos ?? []}
                                name={product.name}
                            />
                        </div>

                        <div className="flex flex-col gap-space-md lg:col-span-6 lg:pl-space-md">
                            <div className="flex flex-col gap-space-xs">
                                <p className="text-label-lg uppercase tracking-widest text-secondary">
                                    {categoryLabel}
                                </p>
                                <h1 className="text-headline-lg-mobile uppercase tracking-tight text-on-surface md:text-headline-lg">
                                    {product.name}
                                </h1>
                                {product.material && (
                                    <div className="pt-1">
                                        <span className="inline-flex rounded-full bg-surface-container-high px-3 py-1 text-label-md text-on-surface">
                                            {product.material}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {product.description && (
                                <p className="whitespace-pre-line text-body-lg text-on-surface-variant">
                                    {product.description}
                                </p>
                            )}

                            <EnquiryPanel
                                name={product.name}
                                slug={product.slug}
                                category={product.category}
                                sizes={product.sizes ?? []}
                            />

                            <TrustBadges />
                        </div>
                    </div>
                </section>
            </Container>
            {related.length > 0 && (
                <Container className="bg-surface-container-low">
                    <section className="w-full py-space-xl">
                        <div className="mb-space-lg flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
                            <div className="flex flex-col gap-space-xs">
                                <p className="text-label-lg uppercase tracking-widest text-secondary">
                                    Curated Pairings
                                </p>
                                <h2 className="text-headline-lg-mobile uppercase text-on-surface md:text-headline-lg">
                                    Related Products
                                </h2>
                            </div>
                            <Link
                                href={`/products?category=${product.category}`}
                                className="inline-flex items-center gap-2 text-label-lg uppercase text-on-surface transition-colors hover:text-secondary"
                            >
                                <span>View All Sculptures</span>
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
                            {related.map((p) => (
                                <ProductCard
                                    key={p.slug}
                                    name={p.name}
                                    slug={p.slug}
                                    category={p.category}
                                    photo={p.photos?.[0]}
                                />
                            ))}
                        </div>
                    </section>
                </Container>
            )}
        </>
    );
}

function TrustBadges() {
    const badges = ["100% Natural Stone", "Jaipur Artisans", "Crated Delivery"];
    return (
        <div className="grid grid-cols-3 gap-space-sm pt-2">
            {badges.map((label) => (
                <div
                    key={label}
                    className="flex flex-col gap-2 rounded-lg bg-surface-container-low p-3"
                >
                    <span className="h-0.5 w-6 rounded-full bg-secondary-fixed-dim" />
                    <span className="text-label-md font-semibold text-on-surface">
                        {label}
                    </span>
                </div>
            ))}
        </div>
    );
}

function ProductSkeleton() {
    return (
        <div className="w-full bg-marble px-space-sm pb-space-xl pt-space-lg md:px-margin">
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
                <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface-container-high lg:col-span-6" />
                <div className="flex flex-col gap-space-md lg:col-span-6">
                    <div className="h-4 w-48 animate-pulse rounded bg-surface-container-high" />
                    <div className="h-12 w-3/4 animate-pulse rounded bg-surface-container-high" />
                    <div className="h-24 w-full animate-pulse rounded bg-surface-container-high" />
                </div>
            </div>
        </div>
    );
}

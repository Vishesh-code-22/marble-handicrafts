// app/admin/(dashboard)/products/page.tsx
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import Authed from "@/components/admin/Authed";
import PageHeader from "@/components/admin/PageHeader";
import Pagination from "@/components/admin/Pagination";
import ProductList, {
    type ProductRow,
} from "@/components/admin/products/ProductList";
import { getTotalPages, PAGE_SIZE, parsePage } from "@/lib/admin/pagination";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type SearchParams = Promise<{ page?: string }>;

export default function ProductsPage({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    return (
        <Suspense fallback={<AdminPageSkeleton />}>
            <Authed>
                <ProductsContent searchParams={searchParams} />
            </Authed>
        </Suspense>
    );
}

async function ProductsContent({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    const sp = await searchParams;

    await connectDB();
    const total = await Product.countDocuments({});
    const totalPages = getTotalPages(total);
    const page = Math.min(parsePage(sp.page), totalPages);

    const products = await Product.find({})
        .sort({ createdAt: -1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean();

    const rows: ProductRow[] = products.map((p) => ({
        id: String(p._id),
        name: p.name,
        category: p.category,
        sizes: p.sizes ?? [],
        material: p.material ?? "",
        isActive: p.isActive === true, // same rule the public pages use
        photo: p.photos?.[0],
    }));

    return (
        <>
            <PageHeader
                eyebrow="Catalog Inventory"
                title="Products"
                actions={
                    <Link
                        href="/admin/products/new"
                        className="inline-flex items-center gap-2 rounded-lg bg-secondary-container px-5 py-2.5 text-label-lg uppercase text-on-secondary-fixed shadow-sm transition-colors hover:bg-secondary-fixed-dim"
                    >
                        <Plus className="size-[18px]" aria-hidden="true" />
                        Add New Product
                    </Link>
                }
            />

            <ProductList rows={rows} />

            <Pagination
                basePath="/admin/products"
                page={page}
                totalPages={totalPages}
                total={total}
                pageSize={PAGE_SIZE}
            />
        </>
    );
}

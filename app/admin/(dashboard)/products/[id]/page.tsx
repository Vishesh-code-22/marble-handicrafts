// app/admin/(dashboard)/products/[id]/page.tsx
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import Authed from "@/components/admin/Authed";
import PageHeader from "@/components/admin/PageHeader";
import ProductForm, {
    type ProductFormValues,
} from "@/components/admin/products/ProductForm";
import { CATEGORIES } from "@/lib/constants/categories";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Params = Promise<{ id: string }>;

export default function EditProductPage({ params }: { params: Params }) {
    return (
        <Suspense fallback={<AdminPageSkeleton />}>
            <Authed>
                <EditProductContent params={params} />
            </Authed>
        </Suspense>
    );
}

async function EditProductContent({ params }: { params: Params }) {
    const { id } = await params;
    if (!/^[a-f0-9]{24}$/i.test(id)) notFound();

    await connectDB();
    const product = await Product.findById(id).lean();
    if (!product) notFound();

    const values: ProductFormValues = {
        id: String(product._id),
        name: product.name,
        slug: product.slug,
        category:
            CATEGORIES.find((c) => c === product.category) ??
            "custom-marble-sculptures",
        material: product.material ?? "",
        sizes: product.sizes ?? [],
        description: product.description ?? "",
        photos: product.photos ?? [],
        isActive: product.isActive === true,
    };

    return (
        <>
            <PageHeader
                back={{ href: "/admin/products", label: "Products" }}
                eyebrow="Edit Product"
                title={product.name}
            />
            <ProductForm product={values} />
        </>
    );
}

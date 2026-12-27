// app/admin/(dashboard)/products/new/page.tsx
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import Authed from "@/components/admin/Authed";
import PageHeader from "@/components/admin/PageHeader";
import ProductForm from "@/components/admin/products/ProductForm";
import { Suspense } from "react";

export default function NewProductPage() {
    return (
        <Suspense fallback={<AdminPageSkeleton />}>
            <Authed>
                <PageHeader
                    back={{ href: "/admin/products", label: "Products" }}
                    eyebrow="Add New Product"
                    title="Add New Product"
                    description="Create a new marble handicraft listing."
                />
                <ProductForm />
            </Authed>
        </Suspense>
    );
}

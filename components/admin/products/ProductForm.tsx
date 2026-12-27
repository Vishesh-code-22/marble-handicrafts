// components/admin/products/ProductForm.tsx
"use client";

import { cardClass, fieldClass, labelClass } from "@/components/admin/styles";
import DeleteProductButton from "@/components/admin/products/DeleteProductButton";
import ProductImages from "@/components/admin/products/ProductImages";
import SizeInput from "@/components/admin/products/SizeInput";
import { formatCategory } from "@/components/ProductCard";
import { CATEGORIES, type CategoryType } from "@/lib/constants/categories";
import { readErrorMessage } from "@/lib/utils/readErrorMessage";
import { slugify } from "@/lib/utils/text";
import { Check, CircleAlert, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, type SyntheticEvent, useState } from "react";

export type ProductFormValues = {
    id: string;
    name: string;
    slug: string;
    category: CategoryType;
    material: string;
    sizes: string[];
    description: string;
    photos: string[];
    isActive: boolean;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export default function ProductForm({
    product,
}: {
    product?: ProductFormValues;
}) {
    const router = useRouter();
    const isEdit = Boolean(product);

    const [name, setName] = useState(product?.name ?? "");
    const [slug, setSlug] = useState(product?.slug ?? "");
    const [slugTouched, setSlugTouched] = useState(isEdit); // don't auto-rewrite an existing slug
    const [category, setCategory] = useState<CategoryType>(
        product?.category ?? "custom-marble-sculptures",
    );
    const [material, setMaterial] = useState(product?.material ?? "");
    const [sizes, setSizes] = useState<string[]>(product?.sizes ?? []);
    const [description, setDescription] = useState(product?.description ?? "");
    const [photos, setPhotos] = useState<string[]>(product?.photos ?? []);
    const [isActive, setIsActive] = useState(product?.isActive ?? true);

    const [uploadingCount, setUploadingCount] = useState(0);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        if (saving || uploadingCount > 0) return;
        setError(null);

        const trimmedName = name.trim();
        const trimmedSlug = slug.trim();

        if (!trimmedName) return setError("Please enter a product name.");
        if (!SLUG_PATTERN.test(trimmedSlug)) {
            return setError(
                "The web address can only contain lowercase letters, numbers and single hyphens.",
            );
        }

        setSaving(true);
        try {
            const res = await fetch(
                product
                    ? `/api/admin/products/${product.id}`
                    : "/api/admin/products",
                {
                    method: product ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: trimmedName,
                        slug: trimmedSlug,
                        category,
                        material: material.trim(),
                        sizes,
                        description: description.trim(),
                        photos,
                        isActive,
                    }),
                },
            );

            if (!res.ok) {
                setError(await readErrorMessage(res));
                setSaving(false);
                return;
            }

            router.push("/admin/products");
            router.refresh();
        } catch {
            setError("Could not reach the server. Please try again.");
            setSaving(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-space-md"
        >
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-space-xs rounded-lg bg-error-container p-space-sm text-on-error-container"
                >
                    <CircleAlert
                        className="mt-0.5 size-5 shrink-0"
                        aria-hidden="true"
                    />
                    <p className="text-body-md">{error}</p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-gutter xl:grid-cols-4">
                <div className="flex flex-col gap-space-md xl:col-span-3">
                    <div className={cardClass}>
                        <Field label="Product Name" htmlFor="product-name">
                            <input
                                id="product-name"
                                type="text"
                                value={name}
                                maxLength={120}
                                placeholder="e.g. Makrana Ganesha Idol"
                                onChange={(e) => {
                                    setName(e.target.value);
                                    if (!slugTouched)
                                        setSlug(slugify(e.target.value));
                                }}
                                className={fieldClass}
                            />
                        </Field>

                        <Field
                            label="Web Address"
                            htmlFor="product-slug"
                            hint={
                                isEdit
                                    ? "Changing this breaks any link already shared for this product."
                                    : `Shown as /products/${slug || "your-product"}`
                            }
                        >
                            <input
                                id="product-slug"
                                type="text"
                                value={slug}
                                maxLength={80}
                                placeholder="makrana-ganesha-idol"
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    setSlug(e.target.value.toLowerCase());
                                }}
                                className={fieldClass}
                            />
                        </Field>

                        <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
                            <Field label="Category" htmlFor="product-category">
                                <select
                                    id="product-category"
                                    value={category}
                                    onChange={(e) =>
                                        setCategory(
                                            e.target.value as CategoryType,
                                        )
                                    }
                                    className={fieldClass}
                                >
                                    {CATEGORIES.map((c) => (
                                        <option key={c} value={c}>
                                            {formatCategory(c)}
                                        </option>
                                    ))}
                                </select>
                            </Field>

                            <Field label="Material" htmlFor="product-material">
                                <input
                                    id="product-material"
                                    type="text"
                                    value={material}
                                    maxLength={80}
                                    placeholder="e.g. Makrana White Marble"
                                    onChange={(e) =>
                                        setMaterial(e.target.value)
                                    }
                                    className={fieldClass}
                                />
                            </Field>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <span className={labelClass}>Available Sizes</span>
                            <SizeInput sizes={sizes} onChange={setSizes} />
                        </div>

                        <Field
                            label="Description"
                            htmlFor="product-description"
                            hint={`${description.length}/2000`}
                        >
                            <textarea
                                id="product-description"
                                rows={5}
                                value={description}
                                maxLength={2000}
                                placeholder="Describe craftsmanship, finish and carving details..."
                                onChange={(e) => setDescription(e.target.value)}
                                className={fieldClass}
                            />
                        </Field>
                    </div>

                    <div className={cardClass}>
                        <div className="flex flex-wrap items-center justify-between gap-1">
                            <span className={labelClass}>Product Images</span>
                            <span className="text-label-md text-on-surface-variant">
                                The first image is the main photo
                            </span>
                        </div>
                        <ProductImages
                            photos={photos}
                            setPhotos={setPhotos}
                            uploadingCount={uploadingCount}
                            setUploadingCount={setUploadingCount}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-space-md">
                    <div className={cardClass}>
                        <span className={labelClass}>Visibility</span>
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex flex-col">
                                <span
                                    id="active-label"
                                    className="text-body-md font-medium text-on-surface"
                                >
                                    Active Status
                                </span>
                                <span className="text-label-md text-on-surface-variant">
                                    Show this product on the website
                                </span>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={isActive}
                                aria-labelledby="active-label"
                                onClick={() => setIsActive((v) => !v)}
                                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                                    isActive
                                        ? "bg-secondary"
                                        : "bg-surface-container-highest"
                                }`}
                            >
                                <span
                                    className={`inline-block size-5 rounded-full bg-surface-container-lowest shadow-sm transition-transform ${
                                        isActive
                                            ? "translate-x-6"
                                            : "translate-x-1"
                                    }`}
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col-reverse gap-space-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                    {product && (
                        <DeleteProductButton
                            id={product.id}
                            name={product.name}
                            redirectTo="/admin/products"
                            triggerClassName="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-error-container px-5 py-2.5 text-label-lg uppercase text-on-error-container transition-opacity hover:opacity-90 sm:w-auto"
                        >
                            <Trash2
                                className="size-[18px]"
                                aria-hidden="true"
                            />
                            Delete Product
                        </DeleteProductButton>
                    )}
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                    {uploadingCount > 0 && (
                        <span className="text-label-md text-on-surface-variant">
                            Uploading photos...
                        </span>
                    )}
                    <Link
                        href="/admin/products"
                        className="rounded-lg bg-surface-container-high px-5 py-2.5 text-center text-label-lg uppercase text-on-surface transition-colors hover:bg-surface-container-highest"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={saving || uploadingCount > 0}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary-container px-6 py-2.5 text-label-lg uppercase text-on-secondary-fixed shadow-sm transition-colors hover:bg-secondary-fixed-dim disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Check className="size-[18px]" aria-hidden="true" />
                        {saving
                            ? "Saving..."
                            : isEdit
                              ? "Update Product"
                              : "Save Product"}
                    </button>
                </div>
            </div>
        </form>
    );
}

function Field({
    label,
    htmlFor,
    hint,
    children,
}: {
    label: string;
    htmlFor: string;
    hint?: string;
    children: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={htmlFor} className={labelClass}>
                {label}
            </label>
            {children}
            {hint && (
                <p className="text-label-md text-on-surface-variant">{hint}</p>
            )}
        </div>
    );
}

// components/admin/products/ProductList.tsx
import DeleteProductButton from "@/components/admin/products/DeleteProductButton";
import { formatCategory } from "@/components/ProductCard";
import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type ProductRow = {
    id: string;
    name: string;
    category: string;
    sizes: string[];
    material: string;
    isActive: boolean;
    photo?: string;
};

const editClass =
    "inline-flex items-center gap-1 rounded-md bg-surface-container px-3 py-2 text-label-md text-on-surface transition-colors hover:bg-surface-container-high";
const deleteClass =
    "inline-flex items-center gap-1 rounded-md bg-error-container px-3 py-2 text-label-md text-on-error-container transition-opacity hover:opacity-90";

export default function ProductList({ rows }: { rows: ProductRow[] }) {
    if (rows.length === 0) {
        return (
            <div className="rounded-xl bg-surface-container-lowest py-12 text-center text-body-md text-on-surface-variant shadow-sm">
                No products yet. Add your first one.
            </div>
        );
    }

    return (
        <>
            {/* tablet and desktop: table */}
            <div className="hidden overflow-x-auto rounded-xl bg-surface-container-lowest shadow-sm md:block">
                <table className="w-full min-w-[880px] border-collapse text-left">
                    <thead>
                        <tr className="bg-surface-container-low text-label-md uppercase text-on-surface-variant">
                            <th className="px-4 py-3.5">Photo</th>
                            <th className="px-4 py-3.5">Name</th>
                            <th className="px-4 py-3.5">Sizes</th>
                            <th className="px-4 py-3.5">Category</th>
                            <th className="px-4 py-3.5">Status</th>
                            <th className="px-4 py-3.5">Material</th>
                            <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-body-md text-on-surface">
                        {rows.map((row, i) => (
                            <tr
                                key={row.id}
                                className={`transition-colors hover:bg-surface-container-low/60 ${
                                    i % 2
                                        ? "bg-surface-container-low/40"
                                        : "bg-surface-container-lowest"
                                }`}
                            >
                                <td className="px-4 py-4">
                                    <Thumb src={row.photo} />
                                </td>
                                <td className="px-4 py-4 font-medium">
                                    {row.name}
                                </td>
                                <td className="px-4 py-4">
                                    <SizeChips sizes={row.sizes} />
                                </td>
                                <td className="px-4 py-4 text-on-surface-variant">
                                    {formatCategory(row.category)}
                                </td>
                                <td className="px-4 py-4">
                                    <StatusBadge active={row.isActive} />
                                </td>
                                <td className="px-4 py-4 text-on-surface-variant">
                                    {row.material || "—"}
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/admin/products/${row.id}`}
                                            className={editClass}
                                        >
                                            <Pencil
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                            Edit
                                        </Link>
                                        <DeleteProductButton
                                            id={row.id}
                                            name={row.name}
                                            triggerClassName={deleteClass}
                                        >
                                            <Trash2
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                            Delete
                                        </DeleteProductButton>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* phones: cards */}
            <ul className="flex flex-col gap-space-sm md:hidden">
                {rows.map((row) => (
                    <li
                        key={row.id}
                        className="flex flex-col gap-3 rounded-xl bg-surface-container-lowest p-space-sm shadow-sm"
                    >
                        <div className="flex items-start gap-3">
                            <Thumb src={row.photo} />
                            <div className="min-w-0 flex-1">
                                <p className="break-words font-medium text-on-surface">
                                    {row.name}
                                </p>
                                <p className="text-label-md text-on-surface-variant">
                                    {formatCategory(row.category)}
                                    {row.material ? ` · ${row.material}` : ""}
                                </p>
                            </div>
                            <StatusBadge active={row.isActive} />
                        </div>

                        <SizeChips sizes={row.sizes} />

                        <div className="flex items-center gap-2 border-t border-surface-container-high pt-3">
                            <Link
                                href={`/admin/products/${row.id}`}
                                className={`${editClass} flex-1 justify-center`}
                            >
                                <Pencil className="size-4" aria-hidden="true" />
                                Edit
                            </Link>
                            <DeleteProductButton
                                id={row.id}
                                name={row.name}
                                triggerClassName={`${deleteClass} flex-1 justify-center`}
                            >
                                <Trash2 className="size-4" aria-hidden="true" />
                                Delete
                            </DeleteProductButton>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}

function Thumb({ src }: { src?: string }) {
    return (
        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-surface-container">
            {src && (
                <Image
                    src={src}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                />
            )}
        </div>
    );
}

function StatusBadge({ active }: { active: boolean }) {
    return (
        <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-label-md ${
                active
                    ? "bg-secondary-container text-on-secondary-fixed"
                    : "bg-surface-container-high text-on-surface-variant"
            }`}
        >
            {active ? "Active" : "Inactive"}
        </span>
    );
}

function SizeChips({ sizes }: { sizes: string[] }) {
    if (sizes.length === 0)
        return <span className="text-on-surface-variant">—</span>;
    const shown = sizes.slice(0, 4);
    return (
        <div className="flex flex-wrap gap-1.5">
            {shown.map((s) => (
                <span
                    key={s}
                    className="rounded bg-surface-container px-2 py-0.5 text-label-md text-on-surface-variant"
                >
                    {s}
                </span>
            ))}
            {sizes.length > shown.length && (
                <span className="rounded bg-surface-container px-2 py-0.5 text-label-md text-on-surface-variant">
                    +{sizes.length - shown.length}
                </span>
            )}
        </div>
    );
}

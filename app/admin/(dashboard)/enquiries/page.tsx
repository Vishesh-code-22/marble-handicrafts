// app/admin/(dashboard)/enquiries/page.tsx
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import Authed from "@/components/admin/Authed";
import EnquiryList, {
    type EnquiryRow,
} from "@/components/admin/enquiries/EnquiryList";
import PageHeader from "@/components/admin/PageHeader";
import Pagination from "@/components/admin/Pagination";
import {
    buildHref,
    getTotalPages,
    PAGE_SIZE,
    parsePage,
} from "@/lib/admin/pagination";
import connectDB from "@/lib/mongodb";
import { escapeRegex } from "@/lib/utils/text";
import Enquiry from "@/models/Enquiry";
import Product from "@/models/Product";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const FILTERS = [
    { value: "all", label: "All" },
    { value: "pending", label: "Not contacted" },
    { value: "whatsapp", label: "On WhatsApp" },
] as const;

type SearchParams = Promise<{ page?: string; q?: string; filter?: string }>;

const receivedFormatter = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
});

function formatReceived(value: Date | undefined) {
    return value ? receivedFormatter.format(new Date(value)) : "—";
}

export default function EnquiriesPage({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    return (
        <Suspense fallback={<AdminPageSkeleton />}>
            <Authed>
                <EnquiriesContent searchParams={searchParams} />
            </Authed>
        </Suspense>
    );
}

async function EnquiriesContent({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    // Take any params from url
    const sp = await searchParams;
    // Extract the value of q, if not present "" is in q
    const q = (sp.q ?? "").trim().slice(0, 100);
    // Extract the filter value, but take only from FILTERS, anything else is all
    const filter = FILTERS.find((f) => f.value === sp.filter)?.value ?? "all";

    // Making a regex from q, mongo can't do contains type operation on string values,
    // it'd match exact values only
    const regex = q ? new RegExp(escapeRegex(q), "i") : null;
    const where = {
        ...(filter === "pending" ? { onWhatsapp: false } : {}),
        ...(filter === "whatsapp" ? { onWhatsapp: true } : {}),
        ...(regex
            ? {
                  $or: [
                      { productName: regex },
                      { customerName: regex },
                      { customerPhone: regex },
                  ],
              }
            : {}),
    };

    await connectDB();
    const total = await Enquiry.countDocuments(where);
    const totalPages = getTotalPages(total);
    const page = Math.min(parsePage(sp.page), totalPages);

    const enquiries = await Enquiry.find(where)
        .sort({ createdAt: -1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean();

    // enquiries only store the product slug, so look up thumbnails for this page
    const slugs = [...new Set(enquiries.map((e) => e.productSlug))];
    const products = slugs.length
        ? await Product.find({ slug: { $in: slugs } })
              .select("slug photos")
              .lean()
        : [];
    const photoBySlug = new Map(products.map((p) => [p.slug, p.photos?.[0]]));

    const rows: EnquiryRow[] = enquiries.map((e) => ({
        id: String(e._id),
        productName: e.productName,
        size: e.size ?? null,
        customerName: e.customerName,
        customerPhone: e.customerPhone,
        onWhatsapp: e.onWhatsapp,
        receivedAt: formatReceived(e.createdAt),
        photo: photoBySlug.get(e.productSlug),
    }));

    const base = "/admin/enquiries";
    const filterParam = filter === "all" ? undefined : filter;

    return (
        <>
            <PageHeader
                eyebrow="Collector Leads"
                title="Enquiries"
                description="Customers who reached out from a product page."
            />

            <div className="flex flex-col gap-space-sm">
                <div className="flex flex-col gap-space-sm md:flex-row md:items-center md:justify-between">
                    <form
                        action={base}
                        role="search"
                        className="relative flex w-full items-center md:max-w-sm"
                    >
                        {filterParam && (
                            <input
                                type="hidden"
                                name="filter"
                                value={filterParam}
                            />
                        )}
                        <Search
                            className="pointer-events-none absolute left-3 size-[18px] text-on-surface-variant"
                            aria-hidden="true"
                        />
                        <input
                            key={q}
                            type="search"
                            name="q"
                            defaultValue={q}
                            maxLength={100}
                            placeholder="Search product, customer or phone..."
                            aria-label="Search enquiries"
                            className="w-full rounded-lg bg-surface-container-lowest py-2.5 pl-10 pr-10 text-body-md text-on-surface shadow-sm placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        />
                        {q && (
                            <Link
                                href={buildHref(base, { filter: filterParam })}
                                aria-label="Clear search"
                                className="absolute right-2 grid size-7 place-items-center rounded text-on-surface-variant hover:text-on-surface"
                            >
                                <X className="size-4" aria-hidden="true" />
                            </Link>
                        )}
                    </form>

                    <nav
                        aria-label="Filter enquiries"
                        className="flex w-full gap-1.5 overflow-x-auto rounded-lg bg-surface-container-low p-1 md:w-auto"
                    >
                        {FILTERS.map((f) => (
                            <Link
                                key={f.value}
                                href={buildHref(base, {
                                    q,
                                    filter:
                                        f.value === "all" ? undefined : f.value,
                                })}
                                aria-current={
                                    f.value === filter ? "page" : undefined
                                }
                                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-label-md transition-colors ${
                                    f.value === filter
                                        ? "bg-primary-container text-on-primary"
                                        : "text-on-surface-variant hover:text-on-surface"
                                }`}
                            >
                                {f.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <EnquiryList rows={rows} />

                <Pagination
                    basePath={base}
                    page={page}
                    totalPages={totalPages}
                    total={total}
                    pageSize={PAGE_SIZE}
                    params={{ q, filter: filterParam }}
                />
            </div>
        </>
    );
}

// components/admin/enquiries/EnquiryList.tsx
import CopyButton from "@/components/admin/CopyButton";
import WhatsappToggle from "@/components/admin/enquiries/WhatsappToggle";
import Image from "next/image";

export type EnquiryRow = {
    id: string;
    productName: string;
    size: string | null;
    customerName: string;
    customerPhone: string;
    onWhatsapp: boolean;
    receivedAt: string;
    photo?: string;
};

export default function EnquiryList({ rows }: { rows: EnquiryRow[] }) {
    if (rows.length === 0) {
        return (
            <div className="rounded-xl bg-surface-container-lowest py-12 text-center text-body-md text-on-surface-variant shadow-sm">
                No enquiries found.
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
                            <th className="px-4 py-3.5">Product</th>
                            <th className="px-4 py-3.5">Selected Size</th>
                            <th className="px-4 py-3.5">Customer Name</th>
                            <th className="px-4 py-3.5">Phone Number</th>
                            <th className="px-4 py-3.5">Received</th>
                            <th className="px-4 py-3.5 text-center">
                                On WhatsApp
                            </th>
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
                                    <div className="flex items-center gap-3">
                                        <Thumb src={row.photo} />
                                        <span className="font-medium">
                                            {row.productName}
                                        </span>
                                        <CopyButton
                                            value={row.productName}
                                            label="Copy product name"
                                        />
                                    </div>
                                </td>
                                <td className="px-4 py-4 text-on-surface-variant">
                                    {row.size ? (
                                        <span className="inline-flex items-center gap-1.5">
                                            {row.size}
                                            <CopyButton
                                                value={row.size}
                                                label="Copy size"
                                            />
                                        </span>
                                    ) : (
                                        "—"
                                    )}
                                </td>
                                <td className="px-4 py-4">
                                    <span className="inline-flex items-center gap-1.5 font-medium">
                                        {row.customerName}
                                        <CopyButton
                                            value={row.customerName}
                                            label="Copy customer name"
                                        />
                                    </span>
                                </td>
                                <td className="px-4 py-4 text-on-surface-variant">
                                    <span className="inline-flex items-center gap-1.5">
                                        {row.customerPhone}
                                        <CopyButton
                                            value={row.customerPhone}
                                            label="Copy phone number"
                                        />
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-4 text-on-surface-variant">
                                    {row.receivedAt}
                                </td>
                                <td className="px-4 py-4 text-center">
                                    <WhatsappToggle
                                        id={row.id}
                                        initial={row.onWhatsapp}
                                    />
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
                                    {row.productName}
                                </p>
                                <p className="text-label-md text-on-surface-variant">
                                    {row.size ?? "No size selected"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                                <p className="font-medium text-on-surface">
                                    {row.customerName}
                                </p>
                                <a
                                    href={`tel:${row.customerPhone.replace(/[^\d+]/g, "")}`}
                                    className="text-body-md text-secondary underline"
                                >
                                    {row.customerPhone}
                                </a>
                            </div>
                            <CopyButton
                                value={row.customerPhone}
                                label="Copy phone number"
                            />
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-surface-container-high pt-3">
                            <span className="text-label-md text-on-surface-variant">
                                {row.receivedAt}
                            </span>
                            <WhatsappToggle
                                id={row.id}
                                initial={row.onWhatsapp}
                                showLabel
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}

function Thumb({ src }: { src?: string }) {
    return (
        <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-surface-container">
            {src && (
                <Image
                    src={src}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                />
            )}
        </div>
    );
}

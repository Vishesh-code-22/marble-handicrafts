"use client";

import { formatCategory } from "@/components/ProductCard";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { type FormEvent, useState } from "react";

type EnquiryPanelProps = {
    name: string;
    slug: string;
    category: string;
    sizes: string[];
};

const inputClass =
    "w-full rounded-lg bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface shadow-sm placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary";

export default function EnquiryPanel({
    name,
    slug,
    category,
    sizes,
}: EnquiryPanelProps) {
    const [size, setSize] = useState<string | null>(null);
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (isSubmitting) return;

        const trimmedName = customerName.trim();
        const trimmedPhone = customerPhone.trim();

        if (trimmedPhone.replace(/\D/g, "").length < 10) {
            setStatus({
                type: "error",
                text: "Please enter a valid phone number.",
            });
            return;
        }

        setIsSubmitting(true);
        setStatus(null);

        // Open the tab right now, while we're still inside the click. If we waited
        // until after the fetch, browsers (Safari especially) can block it as a
        // popup. We point it at WhatsApp once the enquiry is stored.
        const waWindow = window.open("", "_blank");
        if (waWindow) waWindow.opener = null;

        // 1. store the enquiry
        try {
            const res = await fetch("/api/enquiries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    productName: name,
                    productSlug: slug,
                    category,
                    size,
                    customerName: trimmedName,
                    customerPhone: trimmedPhone,
                }),
            });
            const result = await res.json();
            if (!res.ok) console.error(result.error, res.status);
        } catch (err) {
            console.error("Enquiry request failed:", err);
        }

        // 2. build the message and open WhatsApp
        const url = buildWhatsAppUrl(
            buildEnquiryMessage({
                productName: name,
                productSlug: slug,
                category: formatCategory(category),
                size,
                customerName: trimmedName,
                customerPhone: trimmedPhone,
            }),
        );

        if (waWindow) waWindow.location.href = url;
        else window.location.href = url; // popup was blocked, fall back to this tab

        // 3. clean up
        setSize(null);
        setCustomerName("");
        setCustomerPhone("");
        setStatus({
            type: "success",
            text: "Opening WhatsApp with your enquiry...",
        });
        setIsSubmitting(false);
    }

    return (
        <div className="flex flex-col gap-space-md">
            {sizes.length > 0 && (
                <div className="flex flex-col gap-space-xs pt-2">
                    <div className="flex items-center justify-between">
                        <span className="text-label-lg uppercase text-on-surface">
                            Select Size
                        </span>
                        <span className="text-label-md text-secondary">
                            {size ?? "Optional"}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                        {sizes.map((s) => {
                            const active = s === size;
                            return (
                                <button
                                    key={s}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSize(active ? null : s)}
                                    className={`rounded-lg px-4 py-2.5 text-label-lg transition-all duration-200 ${
                                        active
                                            ? "bg-secondary-fixed-dim font-semibold text-on-secondary-fixed shadow-sm"
                                            : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                                    }`}
                                >
                                    {s}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-md"
            >
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-label-lg uppercase text-on-surface">
                        Request Direct Quotation
                    </span>
                    <span className="text-label-md text-on-surface-variant">
                        Bespoke &amp; Global Shipping
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                        <label
                            htmlFor="customer-name"
                            className="text-label-md text-on-surface-variant"
                        >
                            Your Name
                        </label>
                        <input
                            id="customer-name"
                            type="text"
                            required
                            maxLength={80}
                            autoComplete="name"
                            placeholder="e.g. Aarav Sharma"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label
                            htmlFor="customer-phone"
                            className="text-label-md text-on-surface-variant"
                        >
                            Phone / WhatsApp
                        </label>
                        <input
                            id="customer-phone"
                            type="tel"
                            inputMode="tel"
                            required
                            maxLength={20}
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 flex w-full items-center justify-center gap-2.5 rounded-lg bg-secondary-fixed-dim px-6 py-3.5 text-label-lg font-semibold uppercase text-on-secondary-fixed shadow-sm transition-all duration-200 hover:bg-secondary-container disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? "Sending..." : "Enquire on WhatsApp →"}
                </button>

                {status && (
                    <p
                        role="status"
                        className={`pt-1 text-center text-label-md ${
                            status.type === "error"
                                ? "text-red-700"
                                : "text-secondary"
                        }`}
                    >
                        {status.text}
                    </p>
                )}
            </form>
        </div>
    );
}

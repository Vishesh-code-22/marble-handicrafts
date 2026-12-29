"use client";

import { isValidEmail } from "@/lib/utils/validation";
import { buildContactMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight, CircleCheck } from "lucide-react";
import { type ReactNode, type SubmitEvent, useState } from "react";

type FieldName = "name" | "phone" | "email" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["name", "phone", "email", "message"];

const inputBase =
    "w-full rounded-lg px-space-sm py-3 text-body-md text-on-surface shadow-sm transition-colors placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary";
const inputClass = (invalid: boolean) =>
    `${inputBase} ${invalid ? "bg-error-container" : "bg-surface-container-lowest"}`;

function validate(v: Values): Errors {
    const errors: Errors = {};
    const phone = v.phone.trim();

    if (!v.name.trim()) errors.name = "Please enter your name.";
    // same rule as /api/enquiries
    if (
        phone.length > 20 ||
        !/^[+()\d.\-\s]+$/.test(phone) ||
        phone.replace(/\D/g, "").length < 10
    ) {
        errors.phone = "Please enter a valid phone number.";
    }
    if (v.email.trim() && !isValidEmail(v.email)) {
        errors.email = "Please enter a valid email address.";
    }
    if (!v.message.trim()) errors.message = "Please enter your message.";
    return errors;
}

type FieldProps = {
    id: string;
    label: string;
    required?: boolean;
    optional?: boolean;
    error?: string;
    children: ReactNode;
};

function Field({ id, label, required, optional, error, children }: FieldProps) {
    return (
        <div className="flex flex-col gap-space-xs">
            <label htmlFor={id} className="text-label-lg text-on-surface">
                {label}{" "}
                {required && (
                    <span className="text-secondary" aria-hidden="true">
                        *
                    </span>
                )}
                {optional && (
                    <span className="text-label-md text-on-surface-variant">
                        (Optional)
                    </span>
                )}
            </label>
            {children}
            {error && (
                <span
                    id={`${id}-error`}
                    role="alert"
                    className="text-label-md text-error"
                >
                    {error}
                </span>
            )}
        </div>
    );
}

export default function ContactForm() {
    const [values, setValues] = useState<Values>({
        name: "",
        phone: "",
        email: "",
        message: "",
    });
    const [errors, setErrors] = useState<Errors>({});
    const [sent, setSent] = useState(false);

    function update(field: FieldName, value: string) {
        setValues((v) => ({ ...v, [field]: value }));
        setErrors((e) => ({ ...e, [field]: undefined })); // clear this field's error while typing
        setSent(false);
    }

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const found = validate(values);
        setErrors(found);

        const firstInvalid = FIELD_ORDER.find((f) => found[f]);
        if (firstInvalid) {
            setSent(false);
            (
                e.currentTarget.elements.namedItem(
                    firstInvalid,
                ) as HTMLElement | null
            )?.focus();
            return;
        }

        const url = buildWhatsAppUrl(
            buildContactMessage({
                name: values.name.trim(),
                phone: values.phone.trim(),
                email: values.email.trim() || null,
                message: values.message.trim(),
            }),
        );

        // No await before this, so we're still inside the click and the popup is allowed
        const waWindow = window.open(url, "_blank");
        if (waWindow) waWindow.opener = null;
        else window.location.href = url; // popup was blocked, use this tab

        setSent(true);
    }

    const describedBy = (f: FieldName) =>
        errors[f] ? `contact-${f}-error` : undefined;

    return (
        <div className="rounded-xl bg-surface-container-low p-space-md shadow-sm md:p-space-lg">
            <div className="mb-space-md flex flex-col gap-space-xs">
                <span className="text-label-lg uppercase text-secondary">
                    Send an Enquiry
                </span>
                <h2 className="text-headline-sm text-on-surface">
                    Request a Consultation or Quote
                </h2>
            </div>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-space-md"
            >
                <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
                    <Field
                        id="contact-name"
                        label="Name"
                        required
                        error={errors.name}
                    >
                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            maxLength={80}
                            autoComplete="name"
                            placeholder="Your full name"
                            value={values.name}
                            onChange={(e) => update("name", e.target.value)}
                            aria-invalid={!!errors.name}
                            aria-describedby={describedBy("name")}
                            className={inputClass(!!errors.name)}
                        />
                    </Field>
                    <Field
                        id="contact-phone"
                        label="Phone Number"
                        required
                        error={errors.phone}
                    >
                        <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            required
                            maxLength={20}
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={values.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            aria-invalid={!!errors.phone}
                            aria-describedby={describedBy("phone")}
                            className={inputClass(!!errors.phone)}
                        />
                    </Field>
                </div>

                <Field
                    id="contact-email"
                    label="Email"
                    optional
                    error={errors.email}
                >
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) => update("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={describedBy("email")}
                        className={inputClass(!!errors.email)}
                    />
                </Field>

                <Field
                    id="contact-message"
                    label="Message"
                    required
                    error={errors.message}
                >
                    <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        maxLength={1000}
                        placeholder="Tell us about the sculpture, dimensions, or custom requirements..."
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={describedBy("message")}
                        className={`${inputClass(!!errors.message)} resize-none`}
                    />
                </Field>

                {sent && (
                    <div
                        role="status"
                        className="flex items-center gap-space-sm rounded-lg bg-surface-container p-space-sm"
                    >
                        <CircleCheck
                            className="shrink-0 text-secondary"
                            aria-hidden="true"
                        />
                        <p className="text-body-md text-on-surface">
                            WhatsApp is opening with your message. Press send
                            there and our Jaipur studio will reply.
                        </p>
                    </div>
                )}

                <div className="flex flex-col-reverse items-stretch gap-space-sm pt-space-xs sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-label-md text-on-surface-variant">
                        Your message opens in WhatsApp. You send it from there.
                    </p>
                    <button
                        type="submit"
                        className="flex cursor-pointer items-center justify-center gap-space-xs rounded-lg bg-secondary-fixed-dim px-space-md py-3.5 text-label-lg uppercase text-on-secondary-fixed shadow-sm transition-colors hover:bg-secondary-container"
                    >
                        <span>Send Enquiry</span>
                        <ArrowRight size={18} aria-hidden="true" />
                    </button>
                </div>
            </form>
        </div>
    );
}

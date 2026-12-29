import { CONTACT } from "@/lib/constants/contact";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
    ArrowRight,
    type LucideIcon,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from "lucide-react";

const DETAILS: {
    icon: LucideIcon;
    label: string;
    text: string;
    href?: string;
}[] = [
    { icon: MapPin, label: "Studio Address", text: CONTACT.address },
    {
        icon: Phone,
        label: "Phone",
        text: CONTACT.phoneDisplay,
        href: CONTACT.phoneHref,
    },
    {
        icon: Mail,
        label: "Email",
        text: CONTACT.email,
        href: `mailto:${CONTACT.email}`,
    },
];

const whatsappUrl = buildWhatsAppUrl(
    "Hello Marble Handicrafts,\nI would like to know more about your sculptures.",
);

// Google's keyless embed. It works from just an address string.
const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed`;

export default function ContactInfo() {
    return (
        <div className="flex flex-col gap-space-md">
            <div className="flex flex-col gap-space-md rounded-xl bg-surface-container-low p-space-md">
                {DETAILS.map(({ icon: Icon, label, text, href }) => (
                    <div key={label} className="flex items-start gap-space-sm">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-on-primary">
                            <Icon size={20} aria-hidden="true" />
                        </div>
                        <div className="flex min-w-0 flex-col gap-1">
                            <span className="text-label-md uppercase text-secondary">
                                {label}
                            </span>
                            {href ? (
                                <a
                                    href={href}
                                    className="text-body-md text-on-surface transition-colors hover:text-secondary"
                                >
                                    {text}
                                </a>
                            ) : (
                                <p className="text-body-md text-on-surface">
                                    {text}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between rounded-xl bg-primary-container px-space-md py-space-sm text-on-primary shadow-sm transition-colors hover:bg-primary"
            >
                <div className="flex items-center gap-space-sm">
                    <MessageCircle
                        size={22}
                        className="text-secondary-fixed-dim"
                        aria-hidden="true"
                    />
                    <div className="flex flex-col">
                        <span className="text-label-lg uppercase">
                            Chat on WhatsApp
                        </span>
                        <span className="text-label-md text-on-primary-container">
                            Direct response from our Jaipur studio
                        </span>
                    </div>
                </div>
                <ArrowRight
                    className="text-secondary-fixed-dim transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                />
            </a>

            <div className="overflow-hidden rounded-xl bg-surface-container-low p-space-xs">
                <iframe
                    title="Map showing the Marble Handicrafts studio in Jhotwara, Jaipur"
                    src={mapUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-52 w-full rounded-lg border-0"
                />
            </div>
        </div>
    );
}

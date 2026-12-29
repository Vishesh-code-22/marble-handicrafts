// country code + number, digits only. This is the placeholder from the Stitch
// design, so replace it with your brother's real number.
const WHATSAPP_NUMBER = "919955995599";

type EnquiryDetails = {
    productName: string;
    productSlug: string;
    category: string; // already formatted, e.g. "Buddha Statues"
    size: string | null;
    customerName: string;
    customerPhone: string;
};

type ContactDetails = {
    name: string;
    phone: string;
    email: string | null;
    message: string;
};

export function buildEnquiryMessage(d: EnquiryDetails) {
    return [
        "Hello Marble Handicrafts,",
        "I would like to enquire about:",
        `• Product: ${d.productName}`,
        `• Product ID: ${d.productSlug}`,
        `• Category: ${d.category}`,
        `• Size: ${d.size ?? "Not selected"}`,
        `• Name: ${d.customerName}`,
        `• Phone: ${d.customerPhone}`,
    ].join("\n");
}

export function buildWhatsAppUrl(message: string) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactMessage(d: ContactDetails) {
    return [
        "Hello Marble Handicrafts,",
        "I have a question from your website contact form:",
        "",
        d.message,
        "",
        `• Name: ${d.name}`,
        `• Phone: ${d.phone}`,
        ...(d.email ? [`• Email: ${d.email}`] : []),
    ].join("\n");
}

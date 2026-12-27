import { buildWhatsAppUrl } from "@/lib/whatsapp";

// Placeholder images from Stitch. Replace with real photos of your brother's
// work (e.g. put files in /public/about/ and use "/about/studio.jpg").
const IMG = {
    hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVUpAJPXVw4FkM-C7QlGLzpOBT5IdHAx-yj8igrMTHCnC983aen8_zXgYFpJwqv2oru7aBqwVLNJZQntxBEk34keICZ4z_bkJNyr8I_3d2dKCWKdZNv_49vXOMW5UlUnABZJdq0CxTzyp7HzhmCK_z43XJaRFNRTTpPr6wR9e6dt42sWsQr4O-kQ-GC1ZxQoKTW_8OLT23FxUv4nYcVxvqazSyuf1xg8ZEFEquiYEB",
    craft: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmulyL8bwLgddU1r649ugKDqmq3F8buN_nEnwPgoqOgylcNBWPTulZRuEM1R4zMIBKwJPRgRQp_V9svlAletRkBMTljLYGpyXvp9SiMdC6hc8tIuFs1K_nqnODRF51p99ojMQjt9hTaQEMSCzVnhaZNG4BjWHqvPCii6GKC2RR4nonlGur_cfOp85F-aZmWpy-eELnLLaGrAeTbjDjdvnp3MEMvM6Jm3W4e96_6YXK",
    materials:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXhYt9Wdyjrv4HuuB_-56V5biSzUEqogmWHGzQJlXYvi_nSE7An0rxU0xhcxI7V72bwyWNXZylApn0wK2FFii9jl7La_NPpuMGWTA7Wqv_tNFActsEuCSRzid7PjKa2kGukn8a9PeuRGHiReJ5PU844HU03dPKuS_fhYbv8eCnmXthhEUliGtC4SjwXsgGB7ENBq8pjgtrcseI-Fwx-ogkBmd1NdOp_lcCuDFyGlQp",
    commission:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBFDsW7TZIp66B1FZ5I2ANrXYuSFGqiJsqcI6G7Nu6BJ5DKRdy4aTwRZenZWVzn4NIJgPVqnufSt1czhHXGuqdGpQorcD9j7ipL0wzcjvIViX-SKvtZk3iJf8vEveN4BtckFpihRdo_WCHGFKXe2YXgMQNmbh77Zs6OOSgPCS4CvpPvkXIeZppERAk8Uxwn3s_clEcJeFEbo-hIiqgEUpSGfsiQUZFqISkcVVSP_03D",
};

export const ABOUT_HERO = {
    eyebrow: "Jaipur Heritage • Est. 1975",
    title: "Sculpting Timeless Art since 1975",
    body: "Founded in the historic stone-carving heart of Jaipur, Rajasthan, Marble Handicrafts is a family-led atelier dedicated to preserving centuries-old Indian sculptural traditions. For over five decades, our master artisans have transformed raw Makrana marble and natural stone into serene, museum-grade works of spiritual and architectural art.",
    image: {
        src: IMG.hero,
        alt: "Hand-carved white marble Buddha sculpture in a sunlit Jaipur studio",
    },
    stats: [
        { value: "50+", label: "Years of Mastery" },
        { value: "3rd", label: "Generation Artisans" },
        { value: "100%", label: "Hand-Carved Stone" },
    ],
};

export type FeatureContent = {
    eyebrow: string;
    title: string;
    body: string;
    image: { src: string; alt: string };
    cta: { label: string; href: string; external?: boolean };
    reverse?: boolean;
};

export const ABOUT_FEATURES: FeatureContent[] = [
    {
        eyebrow: "Our Craftsmanship & Experience",
        title: "Decades of Chisel & Soul",
        body: "Every sculpture begins as a single, hand-selected block of stone. Using traditional chisels, mallets, and inherited proportions, our Jaipur artisans spend weeks, and often months, shaping each figure by hand. No two pieces are ever identical; each carries the quiet rhythm of the craftsman's hand and the enduring spirit of Rajasthan's sculptural heritage.",
        image: {
            src: IMG.craft,
            alt: "Sculptor carving a marble statue with a chisel and mallet",
        },
        cta: { label: "View Our Works", href: "/products" },
    },
    {
        eyebrow: "Materials & Quality",
        title: "Sourced from Nature's Finest Quarries",
        body: "We work exclusively with premium natural stones: celebrated Makrana white marble, luminous Vietnam marble, and warm-toned Indian sandstone. Each block is inspected for structural purity and natural veining before carving, then finished with multi-stage hand-polishing using water and fine abrasives to achieve a timeless, satin-like glow.",
        image: {
            src: IMG.materials,
            alt: "Samples of white marble and sandstone on a dark slate surface",
        },
        cta: { label: "Explore Materials", href: "/products" },
        reverse: true,
    },
    {
        eyebrow: "Attention to Detail & Custom Commissions",
        title: "Tailored for Sacred & Living Spaces",
        body: "Whether you are commissioning a serene focal piece for a private residence, a bespoke temple idol, or a monumental garden sculpture, we collaborate closely with collectors, architects, and interior designers. From custom dimensions and posture adjustments to traditional gold-leaf detailing, every commission is crafted to harmonize with your space.",
        image: {
            src: IMG.commission,
            alt: "Custom white marble deity sculpture in a minimalist home sanctuary",
        },
        cta: {
            label: "Request a Commission",
            href: buildWhatsAppUrl(
                "Hello Marble Handicrafts,\nI would like to discuss a custom commission.",
            ),
            external: true,
        },
    },
];

export const ABOUT_CTA = {
    eyebrow: "Begin Your Collection",
    title: "Bring Home a Piece of Enduring Heritage",
    body: "Explore our curated collections of hand-carved marble sculptures or reach out to our Jaipur studio to discuss a bespoke piece.",
    primary: { label: "Explore Categories", href: "/products" },
    contactHref: buildWhatsAppUrl(
        "Hello Marble Handicrafts,\nI would like to know more about your sculptures.",
    ),
};

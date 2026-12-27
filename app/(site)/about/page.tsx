import type { Metadata } from "next";
import AboutCta from "@/components/about/AboutCta";
import AboutHero from "@/components/about/AboutHero";
import FeatureSection from "@/components/about/FeatureSection";
import { ABOUT_FEATURES } from "@/lib/constants/about";

export const metadata: Metadata = {
    title: "About Us | Marble Handicrafts",
    description:
        "A family-led Jaipur atelier hand-carving Makrana marble sculptures since 1975.",
};

export default function AboutPage() {
    return (
        <>
            <AboutHero />
            {ABOUT_FEATURES.map((f) => (
                <FeatureSection key={f.title} {...f} />
            ))}
            <AboutCta />
        </>
    );
}

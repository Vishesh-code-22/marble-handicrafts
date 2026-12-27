import { ABOUT_CTA } from "@/lib/constants/about";
import Container from "../Container";
import ArrowLink from "./ArrowLink";

export default function AboutCta() {
    return (
        <Container className="py-space-xl">
            <section className="flex flex-col items-center gap-space-md rounded-xl bg-surface-container-low px-space-md py-space-xl text-center">
                <span className="text-label-lg uppercase tracking-widest text-secondary">
                    {ABOUT_CTA.eyebrow}
                </span>
                <h2 className="max-w-2xl text-headline-lg-mobile text-on-surface md:text-headline-lg">
                    {ABOUT_CTA.title}
                </h2>
                <p className="max-w-xl text-body-md text-on-surface-variant">
                    {ABOUT_CTA.body}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-space-sm pt-space-xs">
                    <ArrowLink href={ABOUT_CTA.primary.href}>
                        {ABOUT_CTA.primary.label}
                    </ArrowLink>
                    <a
                        href={ABOUT_CTA.contactHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full bg-surface-container-highest px-6 py-3.5 text-label-lg uppercase text-on-surface transition-colors hover:bg-surface-container-high"
                    >
                        Contact Us
                    </a>
                </div>
            </section>
        </Container>
    );
}

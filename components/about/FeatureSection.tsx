import Image from "next/image";
import type { FeatureContent } from "@/lib/constants/about";
import Container from "../Container";
import ArrowLink from "./ArrowLink";

// Text and image side by side. `reverse` puts the image on the left on desktop.
// On mobile the text always comes first.
export default function FeatureSection({
    eyebrow,
    title,
    body,
    image,
    cta,
    reverse = false,
}: FeatureContent) {
    return (
        <Container className="py-space-xl">
            <section className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-12">
                <div
                    className={`flex flex-col gap-space-sm lg:col-span-5 ${
                        reverse ? "lg:order-2 lg:col-start-8" : ""
                    }`}
                >
                    <span className="text-headline-md uppercase text-secondary">
                        {eyebrow}
                    </span>
                    <h2 className="text-title-md uppercase text-on-surface">
                        {title}
                    </h2>
                    <p className="text-body-md leading-relaxed text-on-surface-variant">
                        {body}
                    </p>
                    <div className="pt-space-xs">
                        <ArrowLink href={cta.href} external={cta.external}>
                            {cta.label}
                        </ArrowLink>
                    </div>
                </div>

                <div
                    className={`relative aspect-square w-full overflow-hidden rounded-xl bg-primary-container shadow-md lg:col-span-6 ${
                        reverse ? "lg:order-1" : "lg:col-start-7"
                    }`}
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>
            </section>
        </Container>
    );
}

import Image from "next/image";
import { ABOUT_HERO } from "@/lib/constants/about";
import Container from "../Container";

export default function AboutHero() {
    return (
        <Container className="pt-space-lg pb-space-xl">
            <section className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-12">
                <div className="flex flex-col gap-space-md lg:col-span-7 lg:pr-space-lg">
                    <span className="text-label-lg uppercase tracking-widest text-secondary">
                        {ABOUT_HERO.eyebrow}
                    </span>
                    <h1 className="text-display-lg-mobile text-on-surface md:text-display-lg">
                        {ABOUT_HERO.title}
                    </h1>
                    <p className="max-w-xl text-body-lg text-on-surface-variant">
                        {ABOUT_HERO.body}
                    </p>
                    <div className="flex flex-wrap gap-x-space-lg gap-y-space-md pt-space-xs">
                        {ABOUT_HERO.stats.map((s) => (
                            <div key={s.label} className="flex flex-col">
                                <span className="text-headline-lg text-on-surface">
                                    {s.value}
                                </span>
                                <span className="text-label-md uppercase text-on-surface-variant">
                                    {s.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-surface-container-low shadow-sm lg:col-span-5">
                    <Image
                        src={ABOUT_HERO.image.src}
                        alt={ABOUT_HERO.image.alt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover"
                    />
                </div>
            </section>
        </Container>
    );
}

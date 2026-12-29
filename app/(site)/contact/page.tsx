import Container from "@/components/Container";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import WhyUs from "@/components/home/WhyUs";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Marble Handicrafts",
    description:
        "Commission a bespoke marble sculpture or visit our Jaipur studio. Call, WhatsApp or send an enquiry.",
};

export default function ContactPage() {
    return (
        <>
            <Container className="pt-space-lg pb-space-md md:pt-space-xl md:pb-space-lg">
                <section className="flex max-w-3xl flex-col gap-space-sm">
                    <span className="text-label-lg uppercase text-secondary">
                        01 / Studio &amp; Inquiries
                    </span>
                    <h1 className="text-display-lg-mobile text-on-surface md:text-display-lg">
                        Get In Touch
                    </h1>
                    <p className="max-w-2xl text-body-lg text-on-surface-variant">
                        Whether you are commissioning a bespoke marble
                        sculpture, sourcing pieces for an architectural project,
                        or visiting our Jaipur studio, our artisans are here to
                        assist you.
                    </p>
                </section>
            </Container>

            <Container className="pb-space-xl">
                <section className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <ContactInfo />
                    </div>
                    <div className="lg:col-span-7">
                        <ContactForm />
                    </div>
                </section>
            </Container>

            <WhyUs />
        </>
    );
}

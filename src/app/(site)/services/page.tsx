import type { Metadata } from "next";
import { ClosingAction } from "@/components/site/home-sections";
import { PageHeader } from "@/components/site/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getServices } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategy, operations and finance advice: the problems we solve and what you receive.",
};

export default async function Services() {
  const services = await getServices();
  return (
    <>
      <PageHeader title="Three ways we help" intro="Start with the problem that sounds most like yours." />
      {services.map((service) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-title`}
          className="px-gutter grid scroll-mt-4 gap-8 border-b py-16 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24"
        >
          <div>
            <h2 id={`${service.id}-title`} className="text-[clamp(2rem,4.6vw,3.5rem)] leading-none">
              {service.title}
            </h2>
            <p className="mt-4 max-w-[36ch] text-lg">{service.summary}</p>
          </div>
          <div className="max-w-[44rem]">
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                ["Problems we solve", service.problems],
                ["What you receive", service.delivered],
              ].map(([label, items]) => (
                <div key={label as string}>
                  <h3 className="text-2xl">{label as string}</h3>
                  <ul className="mt-3">
                    {(items as string[]).map((item) => (
                      <li key={item} className="border-t py-3">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-2xl">Common questions</h3>
            <Accordion className="mt-2 border-y">
              {service.faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="min-h-14 py-4 text-base">{faq.q}</AccordionTrigger>
                  <AccordionContent className="pb-4 text-base">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      ))}
      <ClosingAction />
    </>
  );
}

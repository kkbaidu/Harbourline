import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { TallyForm } from "@/components/site/tally-form";
import { getSettings } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with Harbourline in Accra.",
};

export default async function Contact() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader title="Book a consultation" intro={settings.closingTitle} />
      <div className="px-gutter grid gap-10 py-14 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:py-20">
        <div>
          <dl className="space-y-6">
          {[
            ["Email", settings.email],
            ["Phone", settings.phone],
            ["Office", settings.location],
          ].map(([term, detail]) => (
            <div key={term} className="border-t pt-3">
              <dt className="text-sm text-muted-foreground">{term}</dt>
              <dd className="font-heading text-2xl break-words">{detail}</dd>
            </div>
          ))}
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">Example contact details for a concept project.</p>
        </div>
        <div className="order-first max-w-[40rem] lg:order-none">
          <TallyForm />
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "@/components/motion/figure";
import { ClosingAction } from "@/components/site/home-sections";
import { PageHeader } from "@/components/site/page-header";
import { getCaseStudies } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Sample case studies in operations, finance and strategy.",
};

export default async function Work() {
  const caseStudies = await getCaseStudies();
  return (
    <>
      <PageHeader title="Problems we have worked through" intro="These are sample case studies. The companies and figures are invented." />
      <ul>
        {caseStudies.map((study) => (
          <li key={study.slug} className="border-b">
            <Link href={`/work/${study.slug}`} className="group px-gutter grid gap-4 py-10 md:grid-cols-[4fr_8fr] md:gap-12 lg:py-16">
              <p>
                <Figure value={study.figure} className="font-heading block text-[clamp(3.5rem,8vw,6.5rem)] leading-none text-primary tabular-nums" />
                <span className="mt-2 block text-sm">{study.figureLabel}</span>
              </p>
              <div>
                <p className="text-sm text-muted-foreground">{study.service} · {study.client}</p>
                <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight underline-offset-8 group-hover:underline">
                  {study.title}
                </h2>
                <p className="mt-3 max-w-[56ch]">{study.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <ClosingAction />
    </>
  );
}

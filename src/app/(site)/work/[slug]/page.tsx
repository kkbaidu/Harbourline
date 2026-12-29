import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "@/components/motion/figure";
import { notFound } from "next/navigation";
import { ClosingAction } from "@/components/site/home-sections";
import { PageHeader } from "@/components/site/page-header";
import { getCaseStudies } from "@/sanity/content";

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }));
}

async function find(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return (await getCaseStudies()).find((study) => study.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = await find(params);
  return { title: study.title, description: study.summary };
}

const row = "grid gap-3 border-b py-10 md:grid-cols-[4fr_8fr] md:gap-12";

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const study = await find(params);
  return (
    <article>
      <PageHeader title={study.title} intro={`${study.service} · ${study.client}. A sample case study.`} />
      <p className="px-gutter bg-primary py-14 text-primary-foreground lg:py-20">
        <Figure value={study.figure} className="font-heading block text-[clamp(5rem,15vw,11.5rem)] leading-[0.9] tabular-nums" />
        <span className="mt-3 block">{study.figureLabel}</span>
      </p>
      <div className="px-gutter text-lg">
        <section className={row}>
          <h2 className="text-3xl">The situation</h2>
          <p className="max-w-[60ch]">{study.situation}</p>
        </section>
        <section className={row}>
          <h2 className="text-3xl">What we did</h2>
          <ul className="max-w-[60ch] list-disc space-y-2 pl-5">
            {study.work.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section className={row}>
          <h2 className="text-3xl">What changed</h2>
          <p className="max-w-[60ch]">{study.result}</p>
        </section>
        <Link href="/work" className="my-6 inline-flex min-h-11 items-center underline underline-offset-8">
          All case studies
        </Link>
      </div>
      <ClosingAction />
    </article>
  );
}

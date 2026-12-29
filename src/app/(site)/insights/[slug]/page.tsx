import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingAction } from "@/components/site/home-sections";
import { getInsights } from "@/sanity/content";

export async function generateStaticParams() {
  return (await getInsights()).map(({ slug }) => ({ slug }));
}

async function find(params: PageProps<"/insights/[slug]">["params"]) {
  const { slug } = await params;
  return (await getInsights()).find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const article = await find(params);
  return { title: article.title, description: article.summary };
}

export default async function Article({ params }: PageProps<"/insights/[slug]">) {
  const article = await find(params);
  return (
    <>
      <article className="px-gutter py-14 lg:py-24">
        <div className="mx-auto max-w-[42rem]">
          <p className="text-sm text-muted-foreground">{article.topic} · Sample article</p>
          <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-[-0.015em]">{article.title}</h1>
          <p className="font-heading mt-6 border-b pb-8 text-2xl leading-snug">{article.summary}</p>
          {article.body.map((part) => (
            <section key={part.heading}>
              <h2 className="mt-10 text-3xl">{part.heading}</h2>
              {part.text.map((paragraph) => (
                <p key={paragraph} className="font-heading mt-4 text-[1.3125rem] leading-relaxed text-pretty">{paragraph}</p>
              ))}
            </section>
          ))}
          <Link href="/insights" className="mt-10 inline-flex min-h-11 items-center underline underline-offset-8">
            All insights
          </Link>
        </div>
      </article>
      <ClosingAction />
    </>
  );
}

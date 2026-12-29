import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { getInsights } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Short sample articles on cash, operations and priorities.",
};

export default async function Insights() {
  const insights = await getInsights();
  return (
    <>
      <PageHeader title="Notes for people who run companies" intro="Short reads on cash, operations and priorities. These are sample articles." />
      <ul>
        {insights.map((article) => (
          <li key={article.slug} className="border-b last:border-b-0">
            <Link href={`/insights/${article.slug}`} className="group px-gutter grid gap-2 py-10 md:grid-cols-[2fr_10fr] md:gap-8">
              <p className="text-sm text-muted-foreground md:pt-3">{article.topic}</p>
              <div>
                <h2 className="max-w-[28ch] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight underline-offset-8 group-hover:underline">{article.title}</h2>
                <p className="mt-3 max-w-[60ch]">{article.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

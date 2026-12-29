import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="px-gutter py-24 lg:py-32">
      <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-none">We could not find that page</h1>
      <p className="mt-5 max-w-[52ch] text-lg">The address may be mistyped, or the page may have moved.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </section>
  );
}

"use client";

import Script from "next/script";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const id = process.env.NEXT_PUBLIC_TALLY_FORM_ID;

export function TallyForm() {
  if (!id) {
    return <p className="rounded border border-dashed p-8">The enquiry form is not connected yet.</p>;
  }
  return (
    <>
      <iframe
        data-tally-src={`https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        title="Consultation enquiry form"
        width="100%"
        height={820}
        loading="lazy"
        className="border-0"
      />
      {/* onReady, not onLoad: it also runs when the visitor navigates back here. */}
      <Script src="https://tally.so/widgets/embed.js" onReady={() => window.Tally?.loadEmbeds()} />
      <p className="mt-3 text-sm">
        Form not showing?{" "}
        <a href={`https://tally.so/r/${id}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
          Open it in a new tab
        </a>
      </p>
    </>
  );
}

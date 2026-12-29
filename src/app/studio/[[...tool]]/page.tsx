import { NextStudio } from "next-sanity/studio";
import { Suspense } from "react";
import config from "../../../../sanity.config";
import { projectId } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function Studio() {
  if (!projectId) {
    return <p style={{ padding: 32 }}>Sanity is not connected yet. Add NEXT_PUBLIC_SANITY_PROJECT_ID to .env.local.</p>;
  }
  return (
    <Suspense>
      <NextStudio config={config} />
    </Suspense>
  );
}

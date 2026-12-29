"use client";

import { useState, useSyncExternalStore } from "react";
import LogoLoop from "@/components/LogoLoop";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (change: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};

/** Slow, pausable strip of client names (React Bits LogoLoop). */
export function ClientStrip({ names }: { names: string[] }) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

  return (
    <div className="flex min-w-0 flex-1 items-center gap-4">
      <div className="min-w-0 flex-1">
        <LogoLoop
          logos={names.map((name) => ({ node: <span className="font-heading text-xl whitespace-nowrap text-muted-foreground">{name}</span>, title: name }))}
          speed={paused ? 0 : 30}
          gap={56}
          logoHeight={28}
          fadeOut
          fadeOutColor="#f7f5f0"
          ariaLabel="Sample clients"
        />
      </div>
      {!reduced && (
        <button type="button" onClick={() => setPaused(!paused)} className="min-h-11 min-w-11 shrink-0 text-sm text-muted-foreground underline underline-offset-4">
          {paused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
}

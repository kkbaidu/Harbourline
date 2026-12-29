"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);

/** Reveals the headline line by line, once. The text is in the HTML from the start. */
export function RevealHeadline({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // If the CSS fail-safe has already shown the text, leave it alone.
        if (getComputedStyle(el).opacity === "1") return;
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
          autoSplit: true,
          onSplit: (split) => {
            el.classList.remove("reveal-pending");
            return gsap.from(split.lines, { yPercent: 110, duration: 0.8, ease: "power3.out", stagger: 0.09 });
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <h1 ref={ref} className={`reveal-pending ${className ?? ""}`}>
      {text}
    </h1>
  );
}

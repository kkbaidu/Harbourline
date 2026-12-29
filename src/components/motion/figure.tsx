"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Counts a case study figure up when it comes into view. Renders the final value without JavaScript. */
export function Figure({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      // Only plain numbers such as "31%" or "13"; "1 of 4" stays as written.
      const match = /^(\d+)(%?)$/.exec(value);
      if (!el || !match) return;
      const [, target, suffix] = match;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const count = { n: 0 };
        gsap.to(count, {
          n: Number(target),
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onStart: () => void (el.textContent = `0${suffix}`),
          onUpdate: () => void (el.textContent = `${Math.round(count.n)}${suffix}`),
        });
        return () => void (el.textContent = value);
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

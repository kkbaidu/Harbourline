"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Numbered steps with a brass line that draws across them as you scroll. */
export function Steps({ steps }: { steps: { title: string; summary: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bar]", {
          scaleX: 0,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 65%", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {steps.map((step, index) => (
        <li key={step.title} className="relative border-t-2 border-border pt-4">
          <span aria-hidden data-bar className="absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-brass" />
          {/* The list already numbers itself for screen readers. */}
          <span aria-hidden className="font-heading block text-4xl text-brass">
            {index + 1}
          </span>
          <h3 className="mt-2 text-2xl">{step.title}</h3>
          <p className="mt-2 max-w-[34ch]">{step.summary}</p>
        </li>
      ))}
    </ol>
  );
}

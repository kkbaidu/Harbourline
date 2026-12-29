import Image from "next/image";
import Link from "next/link";
import { RevealHeadline } from "@/components/motion/reveal-headline";
import { hero } from "@/content/site";
import { getSettings } from "@/sanity/content";

export async function Hero() {
  const settings = await getSettings();

  return (
    <section className="grid gap-8 pt-10 pb-14 md:pt-16 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-12 lg:py-16 lg:pl-(--gutter)">
      <div className="px-gutter lg:px-0">
        <RevealHeadline
          text={settings.headline}
          className="text-[clamp(2.75rem,7.2vw,6rem)] leading-none tracking-[-0.015em]"
        />
        <p className="mt-6 max-w-[42ch] text-lg">{settings.lead}</p>
        <Link href={hero.action.href} className="btn-primary mt-8">
          {hero.action.label}
        </Link>
      </div>
      <div className="px-gutter lg:px-0">
        <div className="relative aspect-4/5 overflow-hidden rounded sm:aspect-4/3 lg:aspect-auto lg:h-[clamp(32rem,72svh,44rem)] lg:rounded-r-none">
          <Image
            src={settings.heroImage.src}
            alt={settings.heroImage.alt}
            fill
            preload
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
      </div>
    </section>
  );
}

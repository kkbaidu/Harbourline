import Image from "next/image";
import Link from "next/link";
import { ClientStrip } from "@/components/motion/client-strip";
import { Figure } from "@/components/motion/figure";
import { Steps } from "@/components/motion/steps";
import { steps } from "@/content/home";
import { hero } from "@/content/site";
import { getCaseStudies, getInsights, getServices, getSettings, getTestimonial } from "@/sanity/content";

const section = "px-gutter py-16 lg:py-26";
const heading = "mb-8 text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08]";
const textLink = "inline-flex min-h-11 items-center underline underline-offset-8";

export async function Clients() {
  const { sampleClients } = await getSettings();
  return (
    <section aria-labelledby="clients-title" className="px-gutter border-y py-4">
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-10">
        <h2 id="clients-title" className="!font-sans text-sm text-muted-foreground">
          Sample clients
        </h2>
        <ClientStrip names={sampleClients} />
      </div>
    </section>
  );
}

export async function Services() {
  const services = await getServices();
  return (
    <section className={section}>
      <h2 className={heading}>Where we help</h2>
      <ul className="border-b">
        {services.map((service) => (
          <li key={service.title} className="border-t">
            <Link
              href={`/services#${service.id}`}
              className="service-row relative grid gap-3 py-6 md:grid-cols-[4fr_3fr_5fr] md:items-center md:gap-8"
            >
              <h3 className="text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight">{service.title}</h3>
              <span className="service-image relative block aspect-3/2 overflow-hidden rounded md:max-w-64">
                <Image src={service.image.src} alt="" fill sizes="(min-width: 768px) 16rem, 100vw" className="object-cover" />
              </span>
              <p className="max-w-[44ch]">{service.summary}</p>
              <span aria-hidden className="service-rule absolute inset-x-0 -bottom-px h-0.5 bg-brass" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function CaseStudy() {
  const [caseStudy] = await getCaseStudies();
  return (
    <section
      className={`${section} grid gap-8 bg-primary text-primary-foreground [--ring:#f7f5f0] md:grid-cols-2 md:items-center md:gap-12`}
    >
      <p>
        <Figure
          value={caseStudy.figure}
          className="font-heading block text-[clamp(5rem,15vw,11.5rem)] leading-[0.9] tabular-nums"
        />
        <span className="mt-3 block">{caseStudy.figureLabel}</span>
      </p>
      <div>
        <h2 className="text-[clamp(1.75rem,3.4vw,2.625rem)] leading-tight">{caseStudy.title}</h2>
        <p className="mt-4 max-w-[52ch]">{caseStudy.summary}</p>
        <Link href={`/work/${caseStudy.slug}`} className={`${textLink} mt-4`}>
          Read the sample case study
        </Link>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className={section}>
      <h2 className={heading}>How we work</h2>
      <Steps steps={steps} />
    </section>
  );
}

export async function Testimonial() {
  const testimonial = await getTestimonial();
  return (
    <section className={`${section} border-t`}>
      <figure>
        <blockquote className="font-heading max-w-[24ch] text-[clamp(1.75rem,4vw,3rem)] leading-tight text-balance">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-5 text-sm">{testimonial.source}</figcaption>
      </figure>
    </section>
  );
}

export async function Insight() {
  const [insight] = await getInsights();
  return (
    <section className={`${section} grid gap-6 border-t md:grid-cols-[5fr_7fr] md:items-center md:gap-12`}>
      <div className="relative aspect-4/3 overflow-hidden rounded">
        <Image
          src={insight.image.src}
          alt={insight.image.alt}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[25%_50%]"
        />
      </div>
      <div>
        <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight">{insight.title}</h2>
        <p className="mt-3 max-w-[56ch]">{insight.summary}</p>
        <Link href={`/insights/${insight.slug}`} className={`${textLink} mt-3`}>
          Read the sample article
        </Link>
      </div>
    </section>
  );
}

export async function ClosingAction() {
  const { closingTitle } = await getSettings();
  return (
    <section className={`${section} border-t`}>
      <h2 className="max-w-[14ch] text-[clamp(2.5rem,7vw,5.5rem)] leading-none">{closingTitle}</h2>
      <Link href={hero.action.href} className="btn-primary mt-8">
        {hero.action.label}
      </Link>
    </section>
  );
}

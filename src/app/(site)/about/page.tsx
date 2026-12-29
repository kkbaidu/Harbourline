import type { Metadata } from "next";
import Image from "next/image";
import { ClosingAction } from "@/components/site/home-sections";
import { PageHeader } from "@/components/site/page-header";
import { values } from "@/content/pages";
import { getSettings, getTeam } from "@/sanity/content";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "How Harbourline works, what it values and who is on the team.",
};

const section = "px-gutter py-16 lg:py-24";
const heading = "text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08]";

export default async function About() {
  const [team, settings] = await Promise.all([getTeam(), getSettings()]);
  return (
    <>
      <PageHeader title="Advice that survives Monday morning" intro="Harbourline is a small advisory team in Accra for established companies." />
      <section className={`${section} grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
        <h2 className={heading}>Our story</h2>
        <div className="max-w-[60ch] space-y-4 text-lg">
          <p>Many reports are read once and put in a drawer. Harbourline was started to do the opposite: smaller changes, agreed with the people who have to carry them out.</p>
          <p>We spend time where the work happens, whether that is a warehouse, a shop floor or an accounts office.</p>
          <p className="text-sm text-muted-foreground">This story is part of a concept project and is invented.</p>
        </div>
      </section>
      <section className={`${section} border-t`}>
        <h2 className={heading}>What we hold to</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="border-t-2 border-brass pt-4">
              <h3 className="text-2xl">{value.title}</h3>
              <p className="mt-2">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={`${section} border-t`}>
        <h2 className={heading}>The team</h2>
        <p className="mt-3">Sample profiles with stock photos.</p>
        <ul className="mt-8 grid gap-8 sm:grid-cols-3">
          {team.map((person) => (
            <li key={person.name}>
              <div className="relative aspect-4/5 overflow-hidden rounded">
                <Image src={person.photo.src} alt={person.photo.alt} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover object-top" />
              </div>
              <h3 className="mt-4 text-2xl">{person.name}</h3>
              <p>{person.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={`${section} grid gap-8 border-t md:grid-cols-[4fr_8fr] md:items-center md:gap-16`}>
        <figure className="max-w-sm">
          <div className="relative aspect-4/5 overflow-hidden rounded">
            <Image src={settings.ownerPhoto.src} alt={settings.ownerPhoto.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
          </div>
          {settings.ownerPhotoIsPlaceholder && (
            <figcaption className="mt-2 text-sm text-muted-foreground">Placeholder photo</figcaption>
          )}
        </figure>
        <div>
          <h2 className={heading}>Behind this concept</h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            {site.owner} designed and built this site to show how a consulting firm could present itself online.
          </p>
        </div>
      </section>
      <ClosingAction />
    </>
  );
}

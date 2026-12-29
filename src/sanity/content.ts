import { createClient } from "next-sanity";
import { cacheLife } from "next/cache";
import { defaults } from "@/content/defaults";
import { apiVersion, dataset, projectId } from "./env";

/**
 * Reads from Sanity and falls back to the built-in content when Sanity is not connected,
 * has nothing of that type yet, or cannot be reached. Refreshes about once a minute.
 */
async function read<T>(query: string, fallback: T): Promise<T> {
  "use cache";
  cacheLife("minutes");
  if (!projectId) return fallback;
  try {
    const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" });
    const data = await client.fetch<T | null>(query);
    if (data === null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch (error) {
    console.error("Sanity request failed; showing built-in content.", error);
    return fallback;
  }
}

const image = (field: string, width: number) =>
  `{"src": ${field}.asset->url + "?w=${width}&q=80&auto=format", "alt": coalesce(${field}.alt, "")}`;

export async function getSettings() {
  const saved = await read<Partial<typeof defaults.settings>>(
    `*[_id == "siteSettings"][0]{headline, lead, sampleClients, closingTitle, email, phone, location, ownerPhotoIsPlaceholder,
      "heroImage": select(defined(heroImage.asset) => ${image("heroImage", 1800)}),
      "ownerPhoto": select(defined(ownerPhoto.asset) => ${image("ownerPhoto", 1000)})}`,
    {},
  );
  // Keep the built-in value for any field left empty in the Studio.
  const filled = Object.fromEntries(Object.entries(saved).filter(([, value]) => value != null));
  return { ...defaults.settings, ...filled } as typeof defaults.settings;
}

export const getServices = () =>
  read(
    `*[_type == "service"] | order(order asc){"id": slug.current, title, summary, problems, delivered, faqs[]{q, a}, "image": ${image("image", 900)}}`,
    defaults.services,
  );

export const getCaseStudies = () =>
  read(
    `*[_type == "caseStudy"] | order(order asc){"slug": slug.current, client, service, title, figure, figureLabel, summary, situation, work, result}`,
    defaults.caseStudies,
  );

export const getInsights = () =>
  read(
    `*[_type == "insight"] | order(order asc){"slug": slug.current, topic, title, summary, "body": body[]{heading, "text": paragraphs}, "image": ${image("image", 1600)}}`,
    defaults.insights,
  );

export const getTeam = () =>
  read(`*[_type == "teamMember"] | order(order asc){name, role, "photo": ${image("photo", 1000)}}`, defaults.team);

export const getTestimonial = () => read(`*[_type == "testimonial"][0]{quote, source}`, defaults.testimonial);

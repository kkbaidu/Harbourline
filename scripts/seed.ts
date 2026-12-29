// Copies the built-in content into Sanity. Safe to run again: it never overwrites existing documents.
// Run: npx sanity exec scripts/seed.ts --with-user-token
import { createReadStream } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { defaults } from "../src/content/defaults";

const client = getCliClient({ apiVersion: "2026-12-01" });
const uploaded = new Map<string, string>();

async function photo({ src, alt }: { src: string; alt: string }) {
  let id = uploaded.get(src);
  if (!id) {
    id = (await client.assets.upload("image", createReadStream(join(process.cwd(), "public", src)), { filename: basename(src) }))._id;
    uploaded.set(src, id);
  }
  return { _type: "image", alt, asset: { _type: "reference", _ref: id } };
}

const slug = (current: string) => ({ _type: "slug", current });
const keyed = <T extends object>(items: T[], type: string) => items.map((item, i) => ({ _key: `${type}${i}`, _type: type, ...item }));

async function create(_id: string, _type: string, fields: () => Promise<object> | object) {
  if (await client.getDocument(_id)) return console.log("kept   ", _id);
  await client.createIfNotExists({ _id, _type, ...(await fields()) });
  console.log("created", _id);
}

async function main() {
  const { settings, services, caseStudies, insights, team, testimonial } = defaults;

  await create("siteSettings", "siteSettings", async () => ({
    ...settings,
    heroImage: await photo(settings.heroImage),
    ownerPhoto: await photo(settings.ownerPhoto),
  }));
  for (const [i, { id, image, faqs, ...service }] of services.entries()) {
    await create(`service-${id}`, "service", async () => ({ ...service, slug: slug(id), order: i + 1, faqs: keyed(faqs, "faq"), image: await photo(image) }));
  }
  for (const [i, { slug: address, ...study }] of caseStudies.entries()) {
    await create(`case-${address}`, "caseStudy", () => ({ ...study, slug: slug(address), order: i + 1 }));
  }
  for (const [i, { slug: address, image, body, ...article }] of insights.entries()) {
    await create(`insight-${address}`, "insight", async () => ({
      ...article,
      slug: slug(address),
      order: i + 1,
      image: await photo(image),
      body: keyed(body.map((part) => ({ heading: part.heading, paragraphs: part.text })), "part"),
    }));
  }
  for (const [i, person] of team.entries()) {
    await create(`team-${i + 1}`, "teamMember", async () => ({ name: person.name, role: person.role, order: i + 1, photo: await photo(person.photo) }));
  }
  await create("testimonial-1", "testimonial", () => testimonial);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

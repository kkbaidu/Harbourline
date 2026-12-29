// The built-in content. Shown until Sanity is connected, and used to fill Sanity the first time.
import { closing, insight, sampleClients, services, testimonial } from "./home";
import { caseStudies, insights, serviceDetails, team } from "./pages";
import { hero, site } from "./site";

export const defaults = {
  settings: {
    headline: hero.headline,
    lead: site.description,
    heroImage: hero.image,
    sampleClients,
    closingTitle: closing.title,
    email: site.email,
    phone: site.phone,
    location: site.location,
    ownerPhoto: site.ownerPhoto,
    ownerPhotoIsPlaceholder: true,
  },
  services: serviceDetails.map((detail) => ({
    ...detail,
    image: { src: services.find((s) => s.title === detail.title)!.image, alt: "" },
  })),
  caseStudies,
  // Every article has a photo; only the first one is shown today (on the home page).
  insights: insights.map((article) => ({ ...article, image: insight.image })),
  team: team.map(({ image, ...person }) => ({
    ...person,
    photo: { src: image, alt: `Stock portrait used for the sample profile ${person.name}` },
  })),
  testimonial,
};

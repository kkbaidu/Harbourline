import { defineArrayMember, defineField, defineType } from "sanity";

const text = (name: string, title: string, rows?: number) =>
  defineField({ name, title, type: rows ? "text" : "string", rows, validation: (rule) => rule.required() });

const list = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.required().min(1) });

const photo = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Description for screen readers", type: "string" })],
    validation: (rule) => rule.required(),
  });

const slug = defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() });
const order = defineField({ name: "order", title: "Position (lowest first)", type: "number", initialValue: 10 });

export const schemaTypes = [
  defineType({
    name: "siteSettings",
    title: "Site settings",
    type: "document",
    fields: [
      text("headline", "Home headline"),
      text("lead", "Line under the headline", 3),
      photo("heroImage", "Home photo"),
      list("sampleClients", "Sample client names"),
      text("closingTitle", "Closing call to action"),
      text("email", "Email"),
      text("phone", "Phone"),
      text("location", "Office location"),
      photo("ownerPhoto", "Owner photo (About page)"),
      defineField({ name: "ownerPhotoIsPlaceholder", title: "Show 'Placeholder photo' caption", type: "boolean", initialValue: true }),
    ],
    preview: { prepare: () => ({ title: "Site settings" }) },
  }),
  defineType({
    name: "service",
    title: "Service",
    type: "document",
    fields: [
      text("title", "Name"),
      slug,
      order,
      text("summary", "Summary", 3),
      photo("image", "Photo"),
      list("problems", "Problems we solve"),
      list("delivered", "What the client receives"),
      defineField({
        name: "faqs",
        title: "Common questions",
        type: "array",
        of: [defineArrayMember({ type: "object", name: "faq", fields: [text("q", "Question"), text("a", "Answer", 3)] })],
        validation: (rule) => rule.required().min(1),
      }),
    ],
  }),
  defineType({
    name: "caseStudy",
    title: "Case study",
    type: "document",
    fields: [
      text("title", "Title"),
      slug,
      order,
      text("client", "Client (label invented ones as sample)"),
      text("service", "Service"),
      text("figure", "Headline figure"),
      text("figureLabel", "What the figure means"),
      text("summary", "Summary", 3),
      text("situation", "The situation", 4),
      list("work", "What we did"),
      text("result", "What changed", 4),
    ],
  }),
  defineType({
    name: "insight",
    title: "Article",
    type: "document",
    fields: [
      text("title", "Title"),
      slug,
      order,
      text("topic", "Topic"),
      text("summary", "Summary", 3),
      photo("image", "Photo"),
      defineField({
        name: "body",
        title: "Body",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            name: "part",
            fields: [
              text("heading", "Heading"),
              defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [defineArrayMember({ type: "text" })], validation: (rule) => rule.required().min(1) }),
            ],
          }),
        ],
        validation: (rule) => rule.required().min(1),
      }),
    ],
  }),
  defineType({
    name: "teamMember",
    title: "Team member",
    type: "document",
    fields: [text("name", "Name"), text("role", "Role"), order, photo("photo", "Photo")],
    preview: { select: { title: "name", subtitle: "role", media: "photo" } },
  }),
  defineType({
    name: "testimonial",
    title: "Testimonial",
    type: "document",
    fields: [text("quote", "Quote", 3), text("source", "Who said it")],
    preview: { select: { title: "quote", subtitle: "source" } },
  }),
];

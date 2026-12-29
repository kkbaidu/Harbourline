"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schema";

export default defineConfig({
  name: "harbourline",
  title: "Harbourline",
  basePath: "/studio",
  projectId: projectId || "not-connected",
  dataset,
  schema: {
    types: schemaTypes,
    // There is only one settings document.
    templates: (templates) => templates.filter((t) => t.schemaType !== "siteSettings"),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem().title("Site settings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => item.getId() !== "siteSettings"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});

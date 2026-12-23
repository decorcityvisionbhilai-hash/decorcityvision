import { defineField, defineType } from "sanity";
import { StackCompactIcon } from "@sanity/icons";

// Mirrors the STEPS array in components/Process.tsx.
export default defineType({
  name: "processStep",
  title: "Process Step",
  type: "document",
  icon: StackCompactIcon,
  fields: [
    defineField({ name: "number", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "titleEn",
      title: "Title (English)",
      type: "string",
      description: "Shown on the English site. If left blank, the text above is used.",
    }),
    defineField({ name: "description", type: "text", rows: 2 }),
    defineField({
      name: "descriptionEn",
      title: "Description (English)",
      type: "text",
      rows: 3,
      description: "Shown on the English site. If left blank, the text above is used.",
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [
    { name: "orderAsc", title: "Order", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "number" },
  },
});

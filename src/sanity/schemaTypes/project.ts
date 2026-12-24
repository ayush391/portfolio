import { defineField, defineType } from "sanity";

/** The site shows any other text as plain black on white. */
const COLOR = /^[#\w\s(),.%-]+$/;

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Summary",
      type: "string",
      description:
        "One line, shown under the card and used as the page's search description",
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "Your role",
      type: "string",
      description: 'e.g. "Software engineer, RaftLabs" or "Personal project"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Introduction",
      type: "text",
      description: "The paragraph at the top of the project page",
      validation: (Rule) => Rule.required(),
    }),
    {
      name: "highlights",
      title: "What I built",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: "tech",
      title: "Built with",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      validation: (Rule: any) => Rule.required().min(1),
    },
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description:
        "The symbol without the name, transparent background, about 192 x 192. Shown on the card on phones.",
    }),
    defineField({
      name: "topImage",
      title: "Cover",
      type: "image",
      description: "Carousel card, portrait: 900 x 1200",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bottomImage",
      title: "Banner",
      type: "image",
      description: "Project page, transparent background: 1440 x 1000",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "backgroundColor",
      title: "Background Color",
      type: "string",
      description:
        "Hex color code or CSS gradient (e.g., #3AC9F7 or linear-gradient(#6e80ef, #61dfc7))",
      validation: (Rule) => Rule.required().regex(COLOR, "color"),
    }),
    defineField({
      name: "textColor",
      title: "Text Color",
      type: "string",
      description:
        "Hex color that is easy to read on the background, e.g. #ffffff",
      initialValue: "#ffffff",
      validation: (Rule) => Rule.required().regex(COLOR, "color"),
    }),
    defineField({
      name: "externalLink",
      title: "External Link",
      type: "url",
      description: "Live project or case study. Optional.",
    }),
    defineField({
      name: "linkLabel",
      title: "Link label",
      type: "string",
      description: 'Text on the link button, e.g. "Visit smartiwos.com"',
      hidden: ({ document }) => !document?.externalLink,
      validation: (Rule) =>
        Rule.custom((label, { document }) =>
          document?.externalLink && !label
            ? "Add the text for the link button"
            : true,
        ),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Order in which project appears (lower numbers first)",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show on the site. Turn off to hide the project.",
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "topImage",
      order: "order",
    },
    prepare(selection) {
      const { title, media, order } = selection;
      return {
        title: title,
        subtitle: `Order: ${order}`,
        media: media,
      };
    },
  },
});

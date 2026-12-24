import { defineField, defineType } from "sanity";

export const socialLinks = defineType({
  name: "socialLinks",
  title: "Social Links",
  type: "document",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      description:
        "The name visitors see. GitHub, LinkedIn, Email and LeetCode have their own icon.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "For email, start with mailto:",
      validation: (Rule) =>
        Rule.required().uri({ scheme: ["https", "mailto"] }),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Order in which link appears (lower numbers first)",
      validation: (Rule) => Rule.required().min(0),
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
      title: "platform",
      subtitle: "url",
      order: "order",
    },
    prepare(selection) {
      const { title, subtitle, order } = selection;
      return {
        title: title,
        subtitle: `${subtitle} (Order: ${order})`,
      };
    },
  },
});

import { defineField, defineType } from 'sanity';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Company Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'e.g. "Software Engineer"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Company Logo',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'orgLink',
      title: 'Company Website',
      type: 'url',
      description: 'Optional',
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., "Sep 2023 – Present"',
      validation: (Rule) => Rule.required(),
    }),
    {
      name: 'descList',
      title: 'Description List',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'List of responsibilities and achievements',
      validation: (Rule: any) => Rule.required().min(1),
    },
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which experience appears (lower numbers first)',
      validation: (Rule) => Rule.required().min(0),
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      role: 'role',
      duration: 'duration',
      media: 'logo',
    },
    prepare(selection) {
      const { title, role, duration, media } = selection;
      return {
        title: `${role}, ${title}`,
        subtitle: duration,
        media: media,
      };
    },
  },
});

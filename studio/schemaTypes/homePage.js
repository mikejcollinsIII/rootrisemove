import { defineType, defineField } from 'sanity'

const paragraphs = 'Leave a blank line between paragraphs.'

export default defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'intro', title: 'Intro (top of page)', default: true },
    { name: 'therapist', title: 'Meet your therapist' },
    { name: 'why', title: 'Why sports massage?' },
    { name: 'expect', title: 'What to expect & care tips' },
    { name: 'reviews', title: 'Reviews section' },
  ],
  fields: [
    defineField({ name: 'introHeading', title: 'Heading', type: 'string', group: 'intro', description: 'The main title at the top of the home page.' }),
    defineField({ name: 'introText', title: 'Short intro', type: 'text', rows: 3, group: 'intro' }),

    defineField({ name: 'therapistHeading', title: 'Heading', type: 'string', group: 'therapist' }),
    defineField({
      name: 'therapistImage',
      title: 'Photo',
      type: 'image',
      group: 'therapist',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({ name: 'therapistBio', title: 'Bio', type: 'text', rows: 10, group: 'therapist', description: paragraphs }),

    defineField({ name: 'whyHeading', title: 'Heading', type: 'string', group: 'why' }),
    defineField({ name: 'whyIntro', title: 'Intro', type: 'text', rows: 6, group: 'why', description: paragraphs }),
    defineField({ name: 'benefits', title: 'Benefits', type: 'array', of: [{ type: 'string' }], group: 'why' }),
    defineField({ name: 'whoIntro', title: '"Who can benefit?" intro', type: 'text', rows: 3, group: 'why' }),
    defineField({
      name: 'whoBenefits',
      title: '"Who can benefit?" list',
      type: 'array',
      group: 'why',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Bold part', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Rest of the sentence', type: 'string' }),
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    }),

    defineField({ name: 'whatToExpect', title: 'What to expect', type: 'text', rows: 8, group: 'expect', description: paragraphs }),
    defineField({ name: 'careTipsIntro', title: 'Care tips intro', type: 'string', group: 'expect' }),
    defineField({ name: 'careBefore', title: 'Before your session', type: 'text', rows: 3, group: 'expect' }),
    defineField({ name: 'careAfter', title: 'After your session', type: 'text', rows: 4, group: 'expect' }),

    defineField({ name: 'reviewsHeading', title: 'Heading', type: 'string', group: 'reviews' }),
    defineField({ name: 'reviewsSubheading', title: 'Sub-heading', type: 'string', group: 'reviews' }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
})

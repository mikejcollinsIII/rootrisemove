import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string', description: 'e.g. Siren Pole & Aerial, Borough Rd, Darwen, BB3 1PW' }),
    defineField({ name: 'email', title: 'Contact email', type: 'string' }),
    defineField({ name: 'payment', title: 'Payment', type: 'text', rows: 2 }),
    defineField({ name: 'cancellationPolicy', title: 'Cancellation policy', type: 'text', rows: 5 }),
    defineField({ name: 'accessibility', title: 'Accessibility', type: 'text', rows: 4, description: 'Leave a blank line between paragraphs.' }),
  ],
  preview: { prepare: () => ({ title: 'Contact page' }) },
})

import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Client name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'subtitle', title: 'Sub-line (optional)', type: 'string', description: 'e.g. a gym or club name.' }),
    defineField({ name: 'text', title: 'Review', type: 'text', rows: 8, validation: (r) => r.required() }),
    defineField({ name: 'rating', title: 'Stars', type: 'number', initialValue: 5, validation: (r) => r.required().integer().min(1).max(5) }),
  ],
  preview: { select: { title: 'name', subtitle: 'text' } },
})

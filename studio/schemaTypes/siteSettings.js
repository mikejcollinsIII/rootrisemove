import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'contact', title: 'Contact & social', default: true },
    { name: 'branding', title: 'Logo & header image' },
  ],
  fields: [
    defineField({ name: 'businessName', title: 'Business name', type: 'string', group: 'contact', initialValue: 'Root Rise Move' }),
    defineField({
      name: 'phone',
      title: 'Phone number',
      type: 'string',
      group: 'contact',
      description: 'Shown as typed, e.g. 077144 59384. Spaces are removed for the tap-to-call link.',
    }),
    defineField({ name: 'email', title: 'Email (footer)', type: 'string', group: 'contact' }),
    defineField({ name: 'bookingUrl', title: 'Online booking link', type: 'url', group: 'contact' }),
    defineField({ name: 'instagramUrl', title: 'Instagram link', type: 'url', group: 'contact' }),
    defineField({ name: 'facebookUrl', title: 'Facebook link', type: 'url', group: 'contact' }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'headerImage',
      title: 'Header banner image',
      type: 'image',
      group: 'branding',
      description: 'The wide image across the top of every page.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})

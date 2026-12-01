import { defineType, defineField } from 'sanity'

export const GALLERY_CATEGORIES = ['Custom Bags', 'Corner Pads', 'Ring Covers', 'Rope Spacers', 'Rope Covers']

export default defineType({
  name: 'galleryImage',
  title: 'Gallery image',
  type: 'document',
  fields: [
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: GALLERY_CATEGORIES },
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } },
})

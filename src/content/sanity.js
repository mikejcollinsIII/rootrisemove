import { createClient } from '@sanity/client'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

// null until VITE_SANITY_PROJECT_ID is set, so the site keeps working on its built-in content.
export const sanityClient = projectId
  ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: true })
  : null

// Sanity image URLs accept resize/format params, so no extra image library is needed.
export const imageUrl = (url, width) => (url ? `${url}?auto=format${width ? `&w=${width}` : ''}` : undefined)

export const CONTENT_QUERY = `{
  "settings": *[_id == "siteSettings"][0]{
    businessName, phone, email, bookingUrl, instagramUrl, facebookUrl,
    "logoUrl": logo.asset->url, "logoAlt": logo.alt,
    "headerImageUrl": headerImage.asset->url, "headerImageAlt": headerImage.alt
  },
  "home": *[_id == "homePage"][0]{
    ...,
    "therapistImageUrl": therapistImage.asset->url, "therapistImageAlt": therapistImage.alt
  },
  "contact": *[_id == "contactPage"][0],
  "faqs": *[_type == "faq"] | order(order asc, _createdAt asc){ _id, question, answer },
  "reviews": *[_type == "review"] | order(_createdAt asc){ _id, name, subtitle, text, rating },
  "gallery": *[_type == "galleryImage" && defined(image.asset)] | order(order asc, _createdAt desc){
    _id, title, description, category, "src": image.asset->url, "alt": image.alt
  }
}`

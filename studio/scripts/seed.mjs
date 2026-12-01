// One-off: copies the site's current content and images into your Sanity dataset.
//   SANITY_STUDIO_PROJECT_ID=xxx SANITY_WRITE_TOKEN=yyy npm run seed
// Safe to re-run: documents use fixed ids and are replaced, not duplicated.
import { createClient } from '@sanity/client'
import { createReadStream } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defaults } from '../../src/content/defaults.js'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const token = process.env.SANITY_WRITE_TOKEN
if (!projectId || !token) {
  console.error('Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN (an Editor token from sanity.io/manage → API → Tokens).')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

const asset = async (relPath) => {
  const file = fileURLToPath(new URL(relPath, import.meta.url))
  const doc = await client.assets.upload('image', createReadStream(file), { filename: file.split('/').pop() })
  return doc._id
}
const imageField = (ref, alt) => ({ _type: 'image', asset: { _type: 'reference', _ref: ref }, ...(alt ? { alt } : {}) })

const [logo, header, therapist] = await Promise.all([
  asset('../../src/assets/logo/rootrisemove.png'),
  asset('../../src/assets/rs=w_1023,m.webp'),
  asset('../../src/assets/loz.png'),
])

const { settings, home, contact, faqs, reviews } = defaults
const docs = [
  { _id: 'siteSettings', _type: 'siteSettings', ...settings, logo: imageField(logo, settings.businessName), headerImage: imageField(header, settings.businessName) },
  { _id: 'homePage', _type: 'homePage', ...home, therapistImage: imageField(therapist, 'Lauren - Sports Massage Therapist') },
  { _id: 'contactPage', _type: 'contactPage', ...contact },
  ...faqs.map((f, i) => ({ _id: f._id, _type: 'faq', question: f.question, answer: f.answer, order: i + 1 })),
  ...reviews.map((r) => ({ _id: r._id, _type: 'review', name: r.name, subtitle: r.subtitle, text: r.text, rating: r.rating })),
]

const tx = client.transaction()
docs.forEach((d) => tx.createOrReplace(d))
await tx.commit()
console.log(`Seeded ${docs.length} documents and 3 images. Open the studio to see them.`)

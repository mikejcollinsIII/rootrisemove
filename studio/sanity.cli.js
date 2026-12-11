import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Lets you run `npm run deploy` to host the studio at <studioHost>.sanity.studio
  studioHost: 'rootrisemove',
  deployment: {
    appId: 'k2due3bl4gka4dgor56iwzqs',
  },
})

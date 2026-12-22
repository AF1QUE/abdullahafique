const name = 'Abdullah Al Afique'

const configuredUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined)

export const site = {
  name,
  description: `Personal blog and notes by ${name}.`,
  facebookUrl: 'https://www.facebook.com/AF1QUE/',
  url: new URL(configuredUrl || 'http://localhost:3000').origin,
  indexable: Boolean(configuredUrl) && process.env.VERCEL_ENV !== 'preview',
}

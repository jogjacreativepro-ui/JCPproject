const DEFAULT_SUPABASE_PROJECT_URL = 'https://qzlxugnpgnmslskzahie.supabase.co'

export const STUDIO_MEDIA_BUCKET = 'studio-media'

export const STUDIO_MEDIA_FOLDERS = [
  'uploads',
  'brand',
  'home',
  'services',
  'references',
  'samples',
  'social',
] as const

export function getStudioMediaBaseUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/\/+$/, '')
  const baseUrl =
    configured && !configured.includes('your-project-ref') ? configured : DEFAULT_SUPABASE_PROJECT_URL
  return `${baseUrl}/storage/v1/object/public/${STUDIO_MEDIA_BUCKET}`
}

/** Builds a public Supabase Storage URL inside the studio-media bucket. */
export function studioMediaUrl(objectPath: string): string {
  const cleanPath = objectPath.replace(/^\/+/, '')
  return `${getStudioMediaBaseUrl()}/${cleanPath}`
}

export const DEFAULT_BRAND_LOGO_URL = studioMediaUrl('brand/north-production-logo.png')
export const DEFAULT_HERO_BG_URL = studioMediaUrl('home/hero-production-shoot.jpg')
export const DEFAULT_CTA_BG_URL = studioMediaUrl('home/collab-studio-bg.jpg')

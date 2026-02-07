// Database type definitions for Happy Cleaning website

export interface SiteSettings {
  id: string
  brand_name: string
  hero_headline: string
  hero_subheadline: string
  service_area: string
  whatsapp_number: string
  whatsapp_prefill?: string
  updated_at: string
}

export interface Service {
  id: number
  title: string
  description: string
  icon_name: string
  sort_order: number
  published: boolean
  image_url?: string
}

export interface ProcessStep {
  id: number
  step_number: number
  title: string
  description: string
  icon_name?: string
  published: boolean
}

export interface Differentiator {
  id: number
  title: string
  description?: string
  icon_name?: string
  sort_order: number
  published: boolean
}

export interface Testimonial {
  id: number
  author_name: string
  author_city?: string
  quote: string
  avatar_url?: string
  published: boolean
  sort_order: number
}

export interface GalleryImage {
  id: number
  label: string // 'Antes' or 'Depois'
  image_url: string
  pair_group: string
  sort_order: number
  published: boolean
}

export interface FAQ {
  id: number
  question: string
  answer: string
  sort_order: number
  published: boolean
}

export interface ContactLead {
  id: number
  name?: string
  email?: string
  phone?: string
  city?: string
  service_type?: string
  message?: string
  created_at: string
}

export interface UserProfile {
  user_id: string
  is_admin: boolean
}

export interface SectionImage {
  id: number
  section_name: string
  image_url?: string
  alt_text?: string
  created_at: string
  updated_at: string
}

export interface ContactContent {
  id: number
  title?: string
  subtitle?: string
  email?: string
  phone?: string
  whatsapp?: string
  address?: string
  background_image?: string
  updated_at: string
}

// Helper type for gallery image pairs
export interface GalleryImagePair {
  pair_group: string
  antes: GalleryImage
  depois: GalleryImage
}

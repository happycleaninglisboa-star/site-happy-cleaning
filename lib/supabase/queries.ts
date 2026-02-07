import { createClient } from "./server"
import type {
  SiteSettings,
  Service,
  ProcessStep,
  Differentiator,
  Testimonial,
  GalleryImage,
  GalleryImagePair,
  FAQ,
  ContactLead,
  SectionImage,
  ContactContent,
} from "./types"

/**
 * Fetch site settings (hero content, WhatsApp, etc.)
 */
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("site_settings").select("*").single()

  if (error) {
    console.error("Error fetching site settings:", error)
    return null
  }

  return data
}

/**
 * Fetch published services ordered by sort_order
 */
export async function getServices(): Promise<Service[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching services:", error)
    return []
  }

  return data || []
}

/**
 * Fetch process steps ordered by step_number
 */
export async function getProcessSteps(): Promise<ProcessStep[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("process_steps")
    .select("*")
    .eq("published", true)
    .order("step_number", { ascending: true })

  if (error) {
    console.error("Error fetching process steps:", error)
    return []
  }

  return data || []
}

/**
 * Fetch differentiators ordered by sort_order
 */
export async function getDifferentiators(): Promise<Differentiator[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("differentiators")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching differentiators:", error)
    return []
  }

  return data || []
}

/**
 * Fetch published testimonials ordered by sort_order
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching testimonials:", error)
    return []
  }

  return data || []
}

/**
 * Fetch published gallery images grouped by pair_group
 */
export async function getGalleryImagePairs(): Promise<GalleryImagePair[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching gallery images:", error)
    return []
  }

  const pairs: GalleryImagePair[] = []
  const groupedImages = (data || []).reduce(
    (acc, image) => {
      if (!acc[image.pair_group]) {
        acc[image.pair_group] = {}
      }
      acc[image.pair_group][image.label] = image
      return acc
    },
    {} as Record<string, Record<string, GalleryImage>>,
  )

  // Convert to pairs array
  Object.entries(groupedImages).forEach(([pairGroup, images]) => {
    if (images.Antes && images.Depois) {
      pairs.push({
        pair_group: pairGroup,
        antes: images.Antes,
        depois: images.Depois,
      })
    }
  })

  return pairs
}

/**
 * Fetch published FAQs ordered by sort_order
 */
export async function getFAQs(): Promise<FAQ[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching FAQs:", error)
    return []
  }

  return data || []
}

/**
 * Insert a new contact lead from the contact form
 */
export async function createContactLead(lead: Omit<ContactLead, "id" | "created_at">) {
  const supabase = await createClient()

  const { data, error } = await supabase.from("contact_leads").insert([lead]).select().single()

  if (error) {
    console.error("Error creating contact lead:", error)
    throw error
  }

  return data
}

/**
 * Fetch all section images
 */
export async function getSectionImages(): Promise<SectionImage[]> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("section_images").select("*").order("section_name", { ascending: true })

  if (error) {
    console.error("Error fetching section images:", error)
    return []
  }

  return data || []
}

/**
 * Fetch a specific section image by section name
 */
export async function getSectionImage(sectionName: string): Promise<SectionImage | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("section_images").select("*").eq("section_name", sectionName).single()

  if (error) {
    console.error(`Error fetching section image for ${sectionName}:`, error)
    return null
  }

  return data
}

/**
 * Fetch contact content (phone, email, etc.)
 */
export async function getContactContent(): Promise<ContactContent | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("contact_content").select("*").single()

  if (error) {
    console.error("Error fetching contact content:", error)
    return null
  }

  return data
}

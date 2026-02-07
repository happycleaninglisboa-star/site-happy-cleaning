"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { createClient } from "@/lib/supabase/client"
import type {
  SiteSettings,
  Service,
  ProcessStep,
  Differentiator,
  Testimonial,
  GalleryImage,
  FAQ,
  ContactLead,
} from "@/lib/supabase/types"

interface AdminData {
  siteSettings: SiteSettings | null
  services: Service[]
  processSteps: ProcessStep[]
  differentiators: Differentiator[]
  testimonials: Testimonial[]
  galleryImages: GalleryImage[]
  faqs: FAQ[]
  contactLeads: ContactLead[]
  isLoading: boolean
  refreshData: () => Promise<void>
}

const AdminDataContext = createContext<AdminData | undefined>(undefined)

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Omit<AdminData, "refreshData">>({
    siteSettings: null,
    services: [],
    processSteps: [],
    differentiators: [],
    testimonials: [],
    galleryImages: [],
    faqs: [],
    contactLeads: [],
    isLoading: true,
  })

  const supabase = createClient()

  const loadAllData = async () => {
    setData((prev) => ({ ...prev, isLoading: true }))

    try {
      const [
        siteSettingsResult,
        servicesResult,
        processStepsResult,
        differentiatorsResult,
        testimonialsResult,
        galleryImagesResult,
        faqsResult,
        contactLeadsResult,
      ] = await Promise.all([
        supabase.from("site_settings").select("*").single(),
        supabase.from("services").select("*").order("sort_order"),
        supabase.from("process_steps").select("*").order("step_number"),
        supabase.from("differentiators").select("*").order("sort_order"),
        supabase.from("testimonials").select("*").order("sort_order"),
        supabase.from("gallery_images").select("*").order("sort_order"),
        supabase.from("faqs").select("*").order("sort_order"),
        supabase.from("contact_leads").select("*").order("created_at", { ascending: false }),
      ])

      setData({
        siteSettings: siteSettingsResult.data,
        services: servicesResult.data || [],
        processSteps: processStepsResult.data || [],
        differentiators: differentiatorsResult.data || [],
        testimonials: testimonialsResult.data || [],
        galleryImages: galleryImagesResult.data || [],
        faqs: faqsResult.data || [],
        contactLeads: contactLeadsResult.data || [],
        isLoading: false,
      })
    } catch (error) {
      console.error("Error loading admin data:", error)
      setData((prev) => ({ ...prev, isLoading: false }))
    }
  }

  useEffect(() => {
    loadAllData()
  }, [])

  const contextValue: AdminData = {
    ...data,
    refreshData: loadAllData,
  }

  return <AdminDataContext.Provider value={contextValue}>{children}</AdminDataContext.Provider>
}

export function useAdminData() {
  const context = useContext(AdminDataContext)
  if (context === undefined) {
    throw new Error("useAdminData must be used within an AdminDataProvider")
  }
  return context
}

import { Suspense } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { HeroSection } from "@/components/sections/hero-section"
import { ServicesSection } from "@/components/sections/services-section"
import { ProcessSection } from "@/components/sections/process-section"
import { DifferentiatorsSection } from "@/components/sections/differentiators-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { ServiceAreaSection } from "@/components/sections/service-area-section"
import { FAQSection } from "@/components/sections/faq-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/footer"
import {
  getSiteSettings,
  getServices,
  getProcessSteps,
  getDifferentiators,
  getTestimonials,
  getGalleryImagePairs,
  getFAQs,
} from "@/lib/supabase/queries"

export default async function HomePage() {
  const [siteSettings, services, processSteps, differentiators, testimonials, galleryPairs, faqs] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getProcessSteps(),
    getDifferentiators(),
    getTestimonials(),
    getGalleryImagePairs(),
    getFAQs(),
  ])

  return (
    <LayoutWrapper whatsappNumber={siteSettings?.whatsapp_number} whatsappMessage={siteSettings?.whatsapp_prefill}>
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <HeroSection siteSettings={siteSettings} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-background" />}>
        <ServicesSection services={services} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-muted/30" />}>
        <ProcessSection processSteps={processSteps} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-background" />}>
        <DifferentiatorsSection differentiators={differentiators} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-muted/30" />}>
        <TestimonialsSection testimonials={testimonials} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-background" />}>
        <GallerySection galleryPairs={galleryPairs} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-muted/30" />}>
        <ServiceAreaSection siteSettings={siteSettings} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-background" />}>
        <FAQSection faqs={faqs} />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-muted/30" />}>
        <ContactSection services={services} />
      </Suspense>

      <Footer />
    </LayoutWrapper>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { trackWhatsAppClick } from "@/components/analytics/google-analytics"
import type { SiteSettings } from "@/lib/supabase/types"

interface HeroSectionProps {
  siteSettings: SiteSettings | null
}

export function HeroSection({ siteSettings }: HeroSectionProps) {
  const backgroundImage =
    siteSettings?.hero_background ||
    siteSettings?.hero_image_url ||
    "/modern-clean-bright-living-room-interior-with-whit.jpg"

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-end mb-12 md:mb-16">
          <div className="relative">
            <div className="absolute top-0 left-0 w-20 md:w-24 h-48 md:h-60 border-l-4 md:border-l-8 border-t-4 md:border-t-8 border-white/60"></div>
            <div className="pt-8 md:pt-12 pl-8 md:pl-12">
              <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-white">
                <span className="font-bold block">Cuidamos do seu espaço</span>
                <span className="font-normal block">como se fosse nosso</span>
              </h1>
            </div>
          </div>

          <div className="relative mt-4 md:mt-8">
            <p className="text-white leading-snug text-lg md:text-xl lg:text-2xl font-thin self-end">
              Limpeza profissional com tranquilidade, confiança e bem-estar no seu ambiente. Atendemos Lisboa, Setúbal,
              Évora e Algarve.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
          <Button
            size="lg"
            onClick={() => {
              if (typeof window !== "undefined") {
                document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="bg-primary text-white hover:bg-primary/90 font-bold text-lg md:text-xl px-8 md:px-10 py-5 md:py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Pedir Orçamento
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              trackWhatsAppClick("hero")

              if (typeof window !== "undefined" && siteSettings?.whatsapp_number) {
                const normalizedPhone = siteSettings.whatsapp_number.replace(/\D/g, "")
                const message = encodeURIComponent(siteSettings.whatsapp_prefill || "Olá! Quero orçamento.")
                window.open(`https://wa.me/${normalizedPhone}?text=${message}`, "_blank")
              }
            }}
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold text-lg md:text-xl px-8 md:px-10 py-5 md:py-6 rounded-2xl transition-all duration-300 transform hover:scale-105"
          >
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}

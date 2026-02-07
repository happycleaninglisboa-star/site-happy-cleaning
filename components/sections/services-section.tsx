"use client"

import type React from "react"
import { useRef, useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Service, SectionImage } from "@/lib/supabase/types"
import * as Icons from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface ServicesSectionProps {
  services: Service[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [quemSomosImage, setQuemSomosImage] = useState<SectionImage | null>(null)

  useEffect(() => {
    const fetchQuemSomosImage = async () => {
      const supabase = createClient()
      const { data } = await supabase.from("section_images").select("*").eq("section_name", "quem-somos").maybeSingle()

      if (data) {
        setQuemSomosImage(data)
      }
    }

    fetchQuemSomosImage()
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.8
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4" style={{ color: "#1a9b8e" }}>
            Nossos Serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Oferecemos soluções completas de limpeza para todos os tipos de ambiente
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = Icons[service.icon_name as keyof typeof Icons] as React.ComponentType<{
              className?: string
            }>

            return (
              <Card
                key={service.id}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image_url || "/placeholder.svg?height=200&width=400"}
                    alt={`Serviço de ${service.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardContent className="p-6 space-y-3">
                  <h3 className="font-serif font-semibold text-xl text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {services.map((service) => {
              const IconComponent = Icons[service.icon_name as keyof typeof Icons] as React.ComponentType<{
                className?: string
              }>

              return (
                <Card
                  key={service.id}
                  className="flex-shrink-0 w-[85%] snap-center group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-2xl overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image_url || "/placeholder.svg?height=200&width=400"}
                      alt={`Serviço de ${service.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <CardContent className="p-6 space-y-3">
                    <h3 className="font-serif font-semibold text-xl text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
            onClick={() => scroll("left")}
            aria-label="Serviço anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
            onClick={() => scroll("right")}
            aria-label="Próximo serviço"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Quem Somos Section */}
        <div className="mt-20 relative">
          <div
            className="relative py-20 px-4 md:px-8 rounded-3xl overflow-hidden"
            style={{ backgroundColor: "#35D0C4" }}
          >
            <div className="absolute top-8 left-4 md:left-8 w-20 md:w-24 h-32 md:h-40 border-l-4 md:border-l-8 border-t-4 md:border-t-8 border-white/60 pointer-events-none" />
            <div className="absolute bottom-8 right-4 md:right-8 w-20 md:w-24 h-32 md:h-40 border-r-4 md:border-r-8 border-b-4 md:border-b-8 border-white/60 pointer-events-none" />

            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left side - Text content */}
                <div className="space-y-8 px-4 md:px-16">
                  <div>
                    <h3 className="font-serif font-bold text-3xl md:text-4xl mb-6 text-white">Quem Somos</h3>
                    <div className="space-y-4 text-white leading-relaxed">
                      <p>
                        A Happy Cleaning nasceu dentro de uma empresa de gestão de propriedades (Happy Living) que atua
                        há mais de 10 anos em Lisboa, Sesimbra, Évora e Algarve, gerindo centenas de quartos e
                        alojamentos locais.
                      </p>
                      <p>
                        Percebemos, na prática, como é difícil encontrar empresas de limpeza realmente comprometidas,
                        organizadas e pontuais. Por isso, decidimos criar a nossa própria – para atender aos nossos
                        altos padrões.
                      </p>
                      <p>
                        Ao longo do tempo, afinámos processos, escolhemos cuidadosamente a nossa equipa e elevámos os
                        nossos padrões. Acreditamos que são as pessoas e a forma como trabalham que fazem a verdadeira
                        diferença.
                      </p>
                    </div>
                  </div>

                  {/* Happy Living link */}
                  <div>
                    <a
                      href="https://happyliving.pt/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 font-medium transition-colors duration-300 underline"
                      style={{ color: "#1f2937" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#374151"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#1f2937"
                      }}
                    >
                      <span>Conheça a Happy Living</span>
                      <Icons.ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right side - Image from database */}
                <div className="lg:pl-8 px-4 md:px-8">
                  {quemSomosImage?.image_url ? (
                    <div className="rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={quemSomosImage.image_url || "/placeholder.svg"}
                        alt={quemSomosImage.alt_text || "Equipa da Happy Cleaning"}
                        className="w-full h-96 object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 h-96 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Icons.Image className="w-16 h-16 mx-auto mb-4 opacity-60" />
                        <p className="text-sm opacity-80">Imagem da equipa</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

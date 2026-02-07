"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Differentiator } from "@/lib/supabase/types"
import { Shield, Award, Users, Sparkles, Clock, CheckCircle, Leaf, Star } from "lucide-react"

interface DifferentiatorsSectionProps {
  differentiators: Differentiator[]
}

export function DifferentiatorsSection({ differentiators }: DifferentiatorsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.9
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      })
    }
  }

  const iconMap = {
    award: Award,
    users: Users,
    sparkles: Sparkles,
    shield: Shield,
    clock: Clock,
    "check-circle": CheckCircle,
    leaf: Leaf,
    star: Star,
    // Legacy mappings for backward compatibility
    Award,
    Users,
    Sparkles,
    Shield,
  }

  const fixedDifferentiators = [
    {
      id: 1,
      title: "Pontualidade Garantida",
      description: "Chegamos sempre na hora marcada, respeitando o seu tempo e agenda.",
      icon: "Award",
    },
    {
      id: 2,
      title: "Equipa Certificada",
      description:
        "Profissionais treinados, verificados e com experiência comprovada em limpeza residencial e comercial.",
      icon: "Users",
    },
    {
      id: 3,
      title: "Produtos Ecológicos",
      description: "Utilizamos produtos de limpeza seguros para a sua família, animais de estimação e meio ambiente.",
      icon: "Sparkles",
    },
    {
      id: 4,
      title: "Satisfação 100%",
      description: "Garantimos a qualidade do nosso trabalho. Se não ficar satisfeito, voltamos sem custo adicional.",
      icon: "Shield",
    },
  ]

  const displayDifferentiators = differentiators && differentiators.length > 0 ? differentiators : fixedDifferentiators

  return (
    <section id="diferenciais" className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/professional-woman-in-cleaning-uniform-working-in-.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white relative">
            <div className="absolute top-8 left-8 w-24 h-40 border-l-8 border-t-8 border-white/60 pointer-events-none"></div>

            <div className="pt-16 pl-16">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight text-white">
                <span className="font-normal">Porquê escolher a </span>
                <span className="font-bold">Happy Cleaning?</span>
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-white/90">
                Cuidamos de cada espaço como se fosse nosso. Com atenção aos detalhes, respeito pelo seu tempo e
                compromisso com a confiança que deposita em nós.
              </p>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            {displayDifferentiators.map((item, index) => {
              let IconComponent = Shield // Default fallback

              if (typeof item.icon === "string") {
                // Try lowercase first (database format), then original case
                IconComponent =
                  iconMap[item.icon.toLowerCase() as keyof typeof iconMap] ||
                  iconMap[item.icon as keyof typeof iconMap] ||
                  Shield
              } else if (item.icon) {
                IconComponent = item.icon
              }

              return (
                <div
                  key={item.id}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center group min-h-[220px] flex flex-col justify-center"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-lg md:text-xl text-gray-900 mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>

          <div className="lg:hidden relative">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {displayDifferentiators.map((item) => {
                let IconComponent = Shield // Default fallback

                if (typeof item.icon === "string") {
                  IconComponent =
                    iconMap[item.icon.toLowerCase() as keyof typeof iconMap] ||
                    iconMap[item.icon as keyof typeof iconMap] ||
                    Shield
                } else if (item.icon) {
                  IconComponent = item.icon
                }

                return (
                  <div
                    key={item.id}
                    className="flex-shrink-0 w-[85%] snap-center bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg text-center min-h-[220px] flex flex-col justify-center"
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-gray-900 mb-3 leading-tight">{item.title}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                )
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
              onClick={() => scroll("left")}
              aria-label="Diferencial anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
              onClick={() => scroll("right")}
              aria-label="Próximo diferencial"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

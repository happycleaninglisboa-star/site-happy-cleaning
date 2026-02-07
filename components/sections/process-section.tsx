"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { ProcessStep } from "@/lib/supabase/types"

interface ProcessSectionProps {
  processSteps: ProcessStep[]
}

export function ProcessSection({ processSteps }: ProcessSectionProps) {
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

  const defaultSteps = [
    {
      id: 1,
      step_number: 1,
      title: "Primeiro contacto",
      description: "Você entra em contacto connosco através de telefone, mensagem ou e-mail",
    },
    {
      id: 2,
      step_number: 2,
      title: "Visita gratuita",
      description: "Agendamos uma visita ao local, sem compromisso, para entender as suas necessidades específicas",
    },
    {
      id: 3,
      step_number: 3,
      title: "Proposta personalizada",
      description: "Após a visita, enviamos uma proposta detalhada com valores, periodicidade e descrição dos serviços",
    },
    {
      id: 4,
      step_number: 4,
      title: "Confirmação",
      description: "Com a sua aprovação, agendamos o início dos serviços conforme a sua conveniência",
    },
    {
      id: 5,
      step_number: 5,
      title: "Limpeza profissional e feedback contínuo",
      description:
        "Executamos o serviço com qualidade e pontualidade. E mais: acompanhamos de perto o seu grau de satisfação para garantir excelência constante",
    },
  ]

  const stepsToShow = processSteps.length > 0 ? processSteps : defaultSteps

  const DomeIcon = ({ number }: { number: number }) => (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg viewBox="0 0 848 755" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <path d="M424,34C191.11,27.78,41.78,681.11,149,706h552c99-28-42.33-678.67-277-672Z" fill="#35D0C4" />
      </svg>
      <span className="relative z-10 font-bold text-2xl text-white">{number}</span>
    </div>
  )

  return (
    <section id="processo" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4" style={{ color: "#35D0C4" }}>
            Como Trabalhamos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Nosso processo é simples, transparente e focado na sua satisfação
          </p>
        </div>

        <div className="hidden lg:block">
          <div className="relative max-w-7xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary/30 transform -translate-y-1/2 z-0" />

            <div className="relative z-10">
              <div className="flex justify-between items-center px-8">
                {stepsToShow.map((step, index) => {
                  const isAbove = index % 2 === 0

                  return (
                    <div key={step.id} className="flex flex-col items-center w-56">
                      {isAbove && (
                        <div className="text-center mb-16 pb-6">
                          <h3 className="font-serif font-semibold text-lg text-foreground mb-4 text-balance">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed text-balance">
                            {step.description}
                          </p>
                        </div>
                      )}

                      <div className="relative">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0.5 h-16 bg-primary/60 z-0" />
                        <DomeIcon number={step.step_number} />
                      </div>

                      {!isAbove && (
                        <div className="text-center mt-16 pt-6">
                          <h3 className="font-serif font-semibold text-lg text-foreground mb-4 text-balance">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed text-balance">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:block lg:hidden">
          <div className="space-y-8">
            {stepsToShow.map((step, index) => (
              <div key={step.id} className={`flex items-center gap-6 ${index % 2 === 1 ? "flex-row-reverse" : ""}`}>
                <div className="flex-shrink-0">
                  <div className="w-18 h-18">
                    <svg viewBox="0 0 848 755" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M424,34C191.11,27.78,41.78,681.11,149,706h552c99-28-42.33-678.67-277-672Z"
                        fill="#35D0C4"
                      />
                    </svg>
                    <div className="relative -mt-18 flex items-center justify-center h-18">
                      <span className="font-bold text-xl text-white">{step.step_number}</span>
                    </div>
                  </div>
                </div>
                <div className={`flex-1 ${index % 2 === 1 ? "text-right" : ""}`}>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:hidden relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {stepsToShow.map((step) => (
              <div key={step.id} className="flex-shrink-0 w-[85%] snap-center text-center">
                <div className="inline-block w-16 h-16 mb-4 relative">
                  <svg viewBox="0 0 848 755" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M424,34C191.11,27.78,41.78,681.11,149,706h552c99-28-42.33-678.67-277-672Z"
                      fill="#35D0C4"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-bold text-lg text-white">{step.step_number}</span>
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-lg text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">{step.description}</p>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
            onClick={() => scroll("left")}
            aria-label="Passo anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg"
            onClick={() => scroll("right")}
            aria-label="Próximo passo"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

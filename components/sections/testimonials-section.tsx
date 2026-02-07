"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import type { Testimonial } from "@/lib/supabase/types"

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 800)
      return () => clearTimeout(timer)
    }
  }, [isAnimating])

  if (testimonials.length === 0) {
    return (
      <section id="testemunhos" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4" style={{ color: "#35D0C4" }}>
              Testemunhos
            </h2>
            <p className="text-muted-foreground">Nenhum depoimento disponível no momento.</p>
          </div>
        </div>
      </section>
    )
  }

  const getCardPosition = (index: number) => {
    const diff = (index - currentIndex + testimonials.length) % testimonials.length

    if (diff === 0) {
      // Center card - fully visible and prominent
      return {
        transform: `translateX(0) scale(1)`,
        opacity: 1,
        zIndex: 30,
      }
    } else if (diff === 1 || (diff === testimonials.length - 1 && testimonials.length === 2)) {
      // Right card - 50% visible on the side
      return {
        transform: `translateX(120px) scale(0.9)`,
        opacity: 0.7,
        zIndex: 20,
      }
    } else if (diff === testimonials.length - 1 || (diff === 1 && testimonials.length === 2)) {
      // Left card - 50% visible on the side
      return {
        transform: `translateX(-120px) scale(0.9)`,
        opacity: 0.7,
        zIndex: 20,
      }
    } else {
      // Hidden cards
      return {
        transform: `translateX(0) scale(0.8)`,
        opacity: 0,
        zIndex: 10,
      }
    }
  }

  return (
    <section id="testemunhos" className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl mb-4" style={{ color: "#35D0C4" }}>
            Testemunhos
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Veja o que nossos clientes dizem sobre nossos serviços
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative h-80 md:h-96 flex items-center justify-center">
            {testimonials.map((testimonial, index) => {
              const position = getCardPosition(index)
              const isVisible = position.opacity > 0

              return (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="absolute transition-all duration-500 ease-out"
                  style={position}
                >
                  {isVisible && (
                    <Card className="border-0 shadow-2xl rounded-xl overflow-hidden w-72 md:w-80 lg:w-96 bg-white">
                      <CardContent className="p-6 md:p-8 text-center">
                        <div className="mb-4">
                          <p className="font-serif font-semibold text-lg md:text-xl text-foreground">
                            {testimonial.author_name}
                          </p>
                          {testimonial.author_city && (
                            <p className="text-muted-foreground text-sm md:text-base">{testimonial.author_city}</p>
                          )}
                        </div>

                        <div className="flex justify-center mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                          ))}
                        </div>

                        <blockquote className="text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-4 italic">
                          "{testimonial.quote}"
                        </blockquote>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )
            })}
          </div>

          {testimonials.length > 1 && (
            <div className="flex justify-center items-center gap-3 md:gap-4 mt-6 md:mt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0 bg-white/80 backdrop-blur-sm hover:bg-white"
                disabled={isAnimating}
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </Button>

              <div className="flex gap-1.5 md:gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (!isAnimating && index !== currentIndex) {
                        setIsAnimating(true)
                        setCurrentIndex(index)
                      }
                    }}
                    className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-colors ${
                      index === currentIndex ? "bg-primary" : "bg-primary/30"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0 bg-white/80 backdrop-blur-sm hover:bg-white"
                disabled={isAnimating}
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

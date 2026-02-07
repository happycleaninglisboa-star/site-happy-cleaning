import { ContactForm } from "@/components/contact-form"
import type { Service } from "@/lib/supabase/types"

interface ContactSectionProps {
  services: Service[]
}

export function ContactSection({ services }: ContactSectionProps) {
  return (
    <section id="contato" className="py-20 relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&fit=crop)",
        }}
      />
      <div className="absolute inset-0 bg-primary/90" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4 text-white">Entre em Contato</h2>
          <p className="text-lg text-white max-w-2xl mx-auto text-balance">
            Solicite seu orçamento gratuito e sem compromisso
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="md:bg-white/95 md:backdrop-blur-sm md:rounded-2xl md:p-8 md:shadow-xl">
            <ContactForm services={services} />
          </div>
        </div>
      </div>
    </section>
  )
}

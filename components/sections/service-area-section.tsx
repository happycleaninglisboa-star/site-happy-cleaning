import type { SiteSettings } from "@/lib/supabase/types"

interface ServiceAreaSectionProps {
  siteSettings: SiteSettings | null
}

export function ServiceAreaSection({ siteSettings }: ServiceAreaSectionProps) {
  return (
    <section id="area" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4" style={{ color: "#35D0C4" }}>
            Área de Atuação
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">Lisboa – Grande Lisboa</p>
        </div>

        <div className="flex justify-center">
          <div className="relative max-w-md mx-auto">
            <img
              src="/mapa-portugal-lisboa.png"
              alt="Mapa de Portugal com a região de Lisboa destacada"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

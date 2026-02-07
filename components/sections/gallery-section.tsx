"use client"

import { Card } from "@/components/ui/card"
import type { GalleryImagePair } from "@/lib/supabase/types"

interface GallerySectionProps {
  galleryPairs: GalleryImagePair[]
}

export function GallerySection({ galleryPairs }: GallerySectionProps) {
  const defaultGalleryPairs = [
    {
      pair_group: "kitchen-1",
      antes: { image_url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop" },
      depois: { image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop" },
    },
    {
      pair_group: "bathroom-1",
      antes: { image_url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop" },
      depois: { image_url: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=400&h=300&fit=crop" },
    },
    {
      pair_group: "living-1",
      antes: { image_url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop" },
      depois: {
        image_url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&brightness=1.2",
      },
    },
    {
      pair_group: "office-1",
      antes: { image_url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop" },
      depois: { image_url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop" },
    },
  ]

  const displayPairs = galleryPairs.length > 0 ? galleryPairs : defaultGalleryPairs

  return (
    <section id="galeria" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4" style={{ color: "#35D0C4" }}>
            Galeria Antes & Depois
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Veja a transformação que fazemos nos ambientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {displayPairs.slice(0, 4).map((pair) => (
            <Card
              key={pair.pair_group}
              className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="grid grid-cols-2">
                {/* Before */}
                <div className="relative overflow-hidden">
                  <img
                    src={pair.antes.image_url || "/placeholder.svg?height=300&width=400"}
                    alt="Antes da limpeza"
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Antes
                  </div>
                </div>

                {/* After */}
                <div className="relative overflow-hidden">
                  <img
                    src={pair.depois.image_url || "/placeholder.svg?height=300&width=400"}
                    alt="Depois da limpeza"
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Depois
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { GalleryModal } from "./gallery-modal"
import { useToast } from "@/hooks/use-toast"
import type { GalleryImage } from "@/lib/supabase/types"

export function GalleryManager() {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchGalleryImages()
  }, [])

  const fetchGalleryImages = async () => {
    try {
      const { data, error } = await supabase.from("gallery_images").select("*").order("pair_group").order("sort_order")

      if (error) throw error
      setGalleryImages(data || [])
    } catch (error) {
      console.error("Error fetching gallery images:", error)
      toast({
        title: "Erro",
        description: "Erro ao carregar imagens da galeria",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir esta imagem?")) return

    try {
      const { error } = await supabase.from("gallery_images").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Imagem excluída com sucesso",
      })
      fetchGalleryImages()
    } catch (error) {
      console.error("Error deleting gallery image:", error)
      toast({
        title: "Erro",
        description: "Erro ao excluir imagem",
        variant: "destructive",
      })
    }
  }

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const { error } = await supabase.from("gallery_images").update({ published: !published }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Imagem ${!published ? "publicada" : "despublicada"} com sucesso`,
      })
      fetchGalleryImages()
    } catch (error) {
      console.error("Error toggling published:", error)
      toast({
        title: "Erro",
        description: "Erro ao alterar status da imagem",
        variant: "destructive",
      })
    }
  }

  // Group images by pair_group
  const groupedImages = galleryImages.reduce(
    (acc, image) => {
      if (!acc[image.pair_group]) {
        acc[image.pair_group] = []
      }
      acc[image.pair_group].push(image)
      return acc
    },
    {} as Record<string, GalleryImage[]>,
  )

  if (loading) {
    return <div className="flex justify-center p-8">Carregando...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Galeria de Imagens</h2>
          <p className="text-sm text-gray-600">
            {galleryImages.length} imagem{galleryImages.length !== 1 ? "ns" : ""} em {Object.keys(groupedImages).length}{" "}
            par{Object.keys(groupedImages).length !== 1 ? "es" : ""}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Imagem
        </Button>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedImages).map(([pairGroup, images]) => (
          <Card key={pairGroup}>
            <CardHeader>
              <CardTitle className="text-lg">Par {pairGroup}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {images.map((image) => (
                  <div key={image.id} className="relative">
                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={image.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={`${image.label} - Par ${image.pair_group}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-2 left-2">
                      <Badge variant={image.label === "Antes" ? "destructive" : "default"}>{image.label}</Badge>
                    </div>
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Badge variant={image.published ? "default" : "secondary"} className="text-xs">
                        {image.published ? "Pub" : "Ras"}
                      </Badge>
                    </div>
                    <div className="absolute bottom-2 right-2 flex gap-1">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleTogglePublished(image.id, image.published)}
                      >
                        {image.published ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setEditingImage(image)
                          setModalOpen(true)
                        }}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleDelete(image.id)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {galleryImages.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Nenhuma imagem cadastrada ainda.</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar primeira imagem
            </Button>
          </CardContent>
        </Card>
      )}

      <GalleryModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingImage(null)
        }}
        image={editingImage}
        onSuccess={() => {
          fetchGalleryImages()
          setModalOpen(false)
          setEditingImage(null)
        }}
      />
    </div>
  )
}

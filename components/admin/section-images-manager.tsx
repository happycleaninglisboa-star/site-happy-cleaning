"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createBrowserClient } from "@/lib/supabase/client"
import type { SectionImage } from "@/lib/supabase/types"
import { Pencil, Save, X } from "lucide-react"

interface SectionImagesManagerProps {
  initialSectionImages: SectionImage[]
}

export function SectionImagesManager({ initialSectionImages }: SectionImagesManagerProps) {
  const [sectionImages, setSectionImages] = useState(initialSectionImages)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Partial<SectionImage>>({})
  const [isLoading, setIsLoading] = useState(false)

  const supabase = createBrowserClient()

  const handleEdit = (sectionImage: SectionImage) => {
    setEditingId(sectionImage.id)
    setEditForm(sectionImage)
  }

  const handleSave = async () => {
    if (!editingId || !editForm.section_name) return

    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from("section_images")
        .update({
          image_url: editForm.image_url,
          alt_text: editForm.alt_text,
          updated_at: new Date().toISOString(),
        })
        .eq("id", editingId)
        .select()
        .single()

      if (error) throw error

      setSectionImages((prev) => prev.map((item) => (item.id === editingId ? data : item)))
      setEditingId(null)
      setEditForm({})
    } catch (error) {
      console.error("Error updating section image:", error)
      alert("Erro ao atualizar imagem da secção")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm({})
  }

  const handleFileUpload = async (file: File) => {
    if (!editingId) return

    setIsLoading(true)
    try {
      const fileExt = file.name.split(".").pop()
      const fileName = `${editForm.section_name}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage.from("section-images").upload(filePath, file)

      if (uploadError) throw uploadError

      const {
        data: { publicUrl },
      } = supabase.storage.from("section-images").getPublicUrl(filePath)

      setEditForm((prev) => ({ ...prev, image_url: publicUrl }))
    } catch (error) {
      console.error("Error uploading file:", error)
      alert("Erro ao fazer upload da imagem")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6">
        {sectionImages.map((sectionImage) => (
          <Card key={sectionImage.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="capitalize">{sectionImage.section_name}</span>
                {editingId === sectionImage.id ? (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave} disabled={isLoading}>
                      <Save className="w-4 h-4 mr-1" />
                      Guardar
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancel}>
                      <X className="w-4 h-4 mr-1" />
                      Cancelar
                    </Button>
                  </div>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => handleEdit(sectionImage)}>
                    <Pencil className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {editingId === sectionImage.id ? (
                <>
                  <div>
                    <Label htmlFor="image_url">URL da Imagem</Label>
                    <Input
                      id="image_url"
                      value={editForm.image_url || ""}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, image_url: e.target.value }))}
                      placeholder="https://exemplo.com/imagem.jpg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="file_upload">Ou fazer upload de nova imagem</Label>
                    <Input
                      id="file_upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload(file)
                      }}
                    />
                  </div>

                  <div>
                    <Label htmlFor="alt_text">Texto Alternativo</Label>
                    <Textarea
                      id="alt_text"
                      value={editForm.alt_text || ""}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, alt_text: e.target.value }))}
                      placeholder="Descrição da imagem para acessibilidade"
                      rows={2}
                    />
                  </div>

                  {editForm.image_url && (
                    <div>
                      <Label>Pré-visualização</Label>
                      <div className="mt-2 border rounded-lg overflow-hidden">
                        <img
                          src={editForm.image_url || "/placeholder.svg"}
                          alt={editForm.alt_text || "Preview"}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div>
                    <Label>Imagem Atual</Label>
                    {sectionImage.image_url ? (
                      <div className="mt-2 border rounded-lg overflow-hidden">
                        <img
                          src={sectionImage.image_url || "/placeholder.svg"}
                          alt={sectionImage.alt_text || "Section image"}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    ) : (
                      <p className="text-gray-500 mt-2">Nenhuma imagem definida</p>
                    )}
                  </div>

                  {sectionImage.alt_text && (
                    <div>
                      <Label>Texto Alternativo</Label>
                      <p className="text-sm text-gray-600 mt-1">{sectionImage.alt_text}</p>
                    </div>
                  )}

                  <div className="text-xs text-gray-500">
                    Última atualização: {new Date(sectionImage.updated_at).toLocaleString("pt-PT")}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { uploadFile } from "@/lib/supabase/storage"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FileUpload } from "@/components/ui/file-upload"
import { useToast } from "@/hooks/use-toast"
import type { GalleryImage } from "@/lib/supabase/types"

interface GalleryModalProps {
  open: boolean
  onClose: () => void
  image: GalleryImage | null
  onSuccess: () => void
}

export function GalleryModal({ open, onClose, image, onSuccess }: GalleryModalProps) {
  const [formData, setFormData] = useState({
    label: "Antes" as "Antes" | "Depois",
    pair_group: "",
    image_url: "",
    sort_order: 1,
    published: true,
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    if (image) {
      setFormData({
        label: image.label as "Antes" | "Depois",
        pair_group: image.pair_group,
        image_url: image.image_url || "",
        sort_order: image.sort_order,
        published: image.published,
      })
    } else {
      setFormData({
        label: "Antes",
        pair_group: "",
        image_url: "",
        sort_order: 1,
        published: true,
      })
    }
  }, [image])

  const handleUpload = async (file: File) => {
    const result = await uploadFile(file, "antes_depois", "gallery")

    if (result.url) {
      setFormData({ ...formData, image_url: result.url })
    }

    return result
  }

  const handleRemove = () => {
    setFormData({ ...formData, image_url: "" })
  }
  // </CHANGE>

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (image) {
        const { error } = await supabase.from("gallery_images").update(formData).eq("id", image.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Imagem atualizada com sucesso",
        })
      } else {
        const { error } = await supabase.from("gallery_images").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Imagem adicionada com sucesso",
        })
      }

      onSuccess()
    } catch (error) {
      console.error("Error saving gallery image:", error)
      toast({
        title: "Erro",
        description: "Erro ao salvar imagem",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{image ? "Editar Imagem" : "Nova Imagem"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="label">Tipo</Label>
              <Select
                value={formData.label}
                onValueChange={(value: "Antes" | "Depois") => setFormData({ ...formData, label: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Antes">Antes</SelectItem>
                  <SelectItem value="Depois">Depois</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pair_group">Grupo do Par</Label>
              <Input
                id="pair_group"
                value={formData.pair_group}
                onChange={(e) => setFormData({ ...formData, pair_group: e.target.value })}
                placeholder="ex: 1, 2, 3..."
                required
              />
            </div>
          </div>

          <div>
            <Label>Imagem</Label>
            <FileUpload
              onUpload={handleUpload}
              currentUrl={formData.image_url}
              onRemove={handleRemove}
              accept="image/*"
              maxSize={5}
            />
          </div>
          {/* </CHANGE> */}

          <div>
            <Label htmlFor="sort_order">Ordem de Exibição</Label>
            <Input
              id="sort_order"
              type="number"
              min="1"
              value={formData.sort_order}
              onChange={(e) => setFormData({ ...formData, sort_order: Number.parseInt(e.target.value) || 1 })}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="published"
              checked={formData.published}
              onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
            />
            <Label htmlFor="published">Publicado</Label>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || !formData.image_url}>
              {loading ? "Salvando..." : image ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

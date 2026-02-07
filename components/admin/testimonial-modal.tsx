"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FileUpload } from "@/components/ui/file-upload"
import { useToast } from "@/hooks/use-toast"
import type { Testimonial } from "@/lib/supabase/types"

interface TestimonialModalProps {
  open: boolean
  onClose: () => void
  testimonial: Testimonial | null
  onSuccess: () => void
}

export function TestimonialModal({ open, onClose, testimonial, onSuccess }: TestimonialModalProps) {
  const [formData, setFormData] = useState({
    author_name: "",
    author_city: "",
    quote: "",
    avatar_url: "",
    sort_order: 1,
    published: true,
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    if (testimonial) {
      setFormData({
        author_name: testimonial.author_name,
        author_city: testimonial.author_city,
        quote: testimonial.quote,
        avatar_url: testimonial.avatar_url || "",
        sort_order: testimonial.sort_order,
        published: testimonial.published,
      })
    } else {
      setFormData({
        author_name: "",
        author_city: "",
        quote: "",
        avatar_url: "",
        sort_order: 1,
        published: true,
      })
    }
  }, [testimonial])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (testimonial) {
        const { error } = await supabase.from("testimonials").update(formData).eq("id", testimonial.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Testemunho atualizado com sucesso",
        })
      } else {
        const { error } = await supabase.from("testimonials").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Testemunho criado com sucesso",
        })
      }

      onSuccess()
    } catch (error) {
      console.error("Error saving testimonial:", error)
      toast({
        title: "Erro",
        description: "Erro ao salvar testemunho",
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
          <DialogTitle>{testimonial ? "Editar Testemunho" : "Novo Testemunho"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="author_name">Nome do Cliente</Label>
              <Input
                id="author_name"
                value={formData.author_name}
                onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="author_city">Cidade</Label>
              <Input
                id="author_city"
                value={formData.author_city}
                onChange={(e) => setFormData({ ...formData, author_city: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="quote">Depoimento</Label>
            <Textarea
              id="quote"
              value={formData.quote}
              onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
              rows={4}
              required
            />
          </div>

          <div>
            <Label>Avatar do Cliente</Label>
            <FileUpload
              value={formData.avatar_url}
              onChange={(url) => setFormData({ ...formData, avatar_url: url })}
              bucket="public-assets"
              path="avatars"
              accept="image/*"
              maxSize={2 * 1024 * 1024} // 2MB
            />
          </div>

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
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : testimonial ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

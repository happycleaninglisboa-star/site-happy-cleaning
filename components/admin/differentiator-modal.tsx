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
import { useToast } from "@/hooks/use-toast"
import type { Differentiator } from "@/lib/supabase/types"

interface DifferentiatorModalProps {
  open: boolean
  onClose: () => void
  differentiator: Differentiator | null
  onSuccess: () => void
}

export function DifferentiatorModal({ open, onClose, differentiator, onSuccess }: DifferentiatorModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon_name: "",
    sort_order: 1,
    published: true,
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    if (differentiator) {
      setFormData({
        title: differentiator.title,
        description: differentiator.description,
        icon_name: differentiator.icon_name || "",
        sort_order: differentiator.sort_order,
        published: differentiator.published,
      })
    } else {
      setFormData({
        title: "",
        description: "",
        icon_name: "",
        sort_order: 1,
        published: true,
      })
    }
  }, [differentiator])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (differentiator) {
        const { error } = await supabase.from("differentiators").update(formData).eq("id", differentiator.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Diferencial atualizado com sucesso",
        })
      } else {
        const { error } = await supabase.from("differentiators").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Diferencial criado com sucesso",
        })
      }

      onSuccess()
    } catch (error) {
      console.error("Error saving differentiator:", error)
      toast({
        title: "Erro",
        description: "Erro ao salvar diferencial",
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
          <DialogTitle>{differentiator ? "Editar Diferencial" : "Novo Diferencial"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sort_order">Ordem</Label>
              <Input
                id="sort_order"
                type="number"
                min="1"
                value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: Number.parseInt(e.target.value) || 1 })}
                required
              />
            </div>
            <div>
              <Label htmlFor="icon_name">Ícone (Lucide)</Label>
              <Input
                id="icon_name"
                value={formData.icon_name}
                onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
                placeholder="ex: Shield"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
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
              {loading ? "Salvando..." : differentiator ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

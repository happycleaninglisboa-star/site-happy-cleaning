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
import type { ProcessStep } from "@/lib/supabase/types"

interface ProcessModalProps {
  open: boolean
  onClose: () => void
  step: ProcessStep | null
  onSuccess: () => void
}

export function ProcessModal({ open, onClose, step, onSuccess }: ProcessModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    step_number: 1,
    icon_name: "",
    published: true,
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    if (step) {
      setFormData({
        title: step.title,
        description: step.description,
        step_number: step.step_number,
        icon_name: step.icon_name || "",
        published: step.published,
      })
    } else {
      setFormData({
        title: "",
        description: "",
        step_number: 1,
        icon_name: "",
        published: true,
      })
    }
  }, [step])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (step) {
        const { error } = await supabase.from("process_steps").update(formData).eq("id", step.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Etapa atualizada com sucesso",
        })
      } else {
        const { error } = await supabase.from("process_steps").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Etapa criada com sucesso",
        })
      }

      onSuccess()
    } catch (error) {
      console.error("Error saving process step:", error)
      toast({
        title: "Erro",
        description: "Erro ao salvar etapa",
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
          <DialogTitle>{step ? "Editar Etapa" : "Nova Etapa"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="step_number">Número da Etapa</Label>
              <Input
                id="step_number"
                type="number"
                min="1"
                value={formData.step_number}
                onChange={(e) => setFormData({ ...formData, step_number: Number.parseInt(e.target.value) || 1 })}
                required
              />
            </div>
            <div>
              <Label htmlFor="icon_name">Ícone (Lucide)</Label>
              <Input
                id="icon_name"
                value={formData.icon_name}
                onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
                placeholder="ex: CheckCircle"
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
              {loading ? "Salvando..." : step ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

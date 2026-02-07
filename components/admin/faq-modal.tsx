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
import type { Faq } from "@/lib/supabase/types"

interface FaqModalProps {
  open: boolean
  onClose: () => void
  faq: Faq | null
  onSuccess: () => void
}

export function FaqModal({ open, onClose, faq, onSuccess }: FaqModalProps) {
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    sort_order: 1,
    published: true,
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    if (faq) {
      setFormData({
        question: faq.question,
        answer: faq.answer,
        sort_order: faq.sort_order,
        published: faq.published,
      })
    } else {
      setFormData({
        question: "",
        answer: "",
        sort_order: 1,
        published: true,
      })
    }
  }, [faq])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (faq) {
        const { error } = await supabase.from("faqs").update(formData).eq("id", faq.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Pergunta atualizada com sucesso",
        })
      } else {
        const { error } = await supabase.from("faqs").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Pergunta criada com sucesso",
        })
      }

      onSuccess()
    } catch (error) {
      console.error("Error saving faq:", error)
      toast({
        title: "Erro",
        description: "Erro ao salvar pergunta",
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
          <DialogTitle>{faq ? "Editar Pergunta" : "Nova Pergunta"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="question">Pergunta</Label>
            <Input
              id="question"
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="answer">Resposta</Label>
            <Textarea
              id="answer"
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              rows={4}
              required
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
              {loading ? "Salvando..." : faq ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

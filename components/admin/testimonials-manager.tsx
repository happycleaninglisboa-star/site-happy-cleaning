"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { TestimonialModal } from "./testimonial-modal"
import { useToast } from "@/hooks/use-toast"
import type { Testimonial } from "@/lib/supabase/types"

export function TestimonialsManager() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase.from("testimonials").select("*").order("sort_order")

      if (error) throw error
      setTestimonials(data || [])
    } catch (error) {
      console.error("Error fetching testimonials:", error)
      toast({
        title: "Erro",
        description: "Erro ao carregar testemunhos",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este testemunho?")) return

    try {
      const { error } = await supabase.from("testimonials").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Testemunho excluído com sucesso",
      })
      fetchTestimonials()
    } catch (error) {
      console.error("Error deleting testimonial:", error)
      toast({
        title: "Erro",
        description: "Erro ao excluir testemunho",
        variant: "destructive",
      })
    }
  }

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const { error } = await supabase.from("testimonials").update({ published: !published }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Testemunho ${!published ? "publicado" : "despublicado"} com sucesso`,
      })
      fetchTestimonials()
    } catch (error) {
      console.error("Error toggling published:", error)
      toast({
        title: "Erro",
        description: "Erro ao alterar status do testemunho",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return <div className="flex justify-center p-8">Carregando...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Testemunhos</h2>
          <p className="text-sm text-gray-600">
            {testimonials.length} testemunho{testimonials.length !== 1 ? "s" : ""} cadastrado
            {testimonials.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Testemunho
        </Button>
      </div>

      <div className="grid gap-4">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar_url || undefined} />
                    <AvatarFallback>
                      {testimonial.author_name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{testimonial.author_name}</CardTitle>
                    <p className="text-sm text-gray-600">{testimonial.author_city}</p>
                    <p className="text-sm mt-2 italic">"{testimonial.quote}"</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={testimonial.published ? "default" : "secondary"}>
                    {testimonial.published ? "Publicado" : "Rascunho"}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleTogglePublished(testimonial.id, testimonial.published)}
                  >
                    {testimonial.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingTestimonial(testimonial)
                      setModalOpen(true)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(testimonial.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {testimonials.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Nenhum testemunho cadastrado ainda.</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Criar primeiro testemunho
            </Button>
          </CardContent>
        </Card>
      )}

      <TestimonialModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingTestimonial(null)
        }}
        testimonial={editingTestimonial}
        onSuccess={() => {
          fetchTestimonials()
          setModalOpen(false)
          setEditingTestimonial(null)
        }}
      />
    </div>
  )
}

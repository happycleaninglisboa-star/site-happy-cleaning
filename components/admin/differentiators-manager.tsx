"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { DifferentiatorModal } from "./differentiator-modal"
import { useToast } from "@/hooks/use-toast"
import type { Differentiator } from "@/lib/supabase/types"

export function DifferentiatorsManager() {
  const [differentiators, setDifferentiators] = useState<Differentiator[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingDifferentiator, setEditingDifferentiator] = useState<Differentiator | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchDifferentiators()
  }, [])

  const fetchDifferentiators = async () => {
    try {
      const { data, error } = await supabase.from("differentiators").select("*").order("sort_order")

      if (error) throw error
      setDifferentiators(data || [])
    } catch (error) {
      console.error("Error fetching differentiators:", error)
      toast({
        title: "Erro",
        description: "Erro ao carregar diferenciais",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este diferencial?")) return

    try {
      const { error } = await supabase.from("differentiators").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Diferencial excluído com sucesso",
      })
      fetchDifferentiators()
    } catch (error) {
      console.error("Error deleting differentiator:", error)
      toast({
        title: "Erro",
        description: "Erro ao excluir diferencial",
        variant: "destructive",
      })
    }
  }

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const { error } = await supabase.from("differentiators").update({ published: !published }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Diferencial ${!published ? "publicado" : "despublicado"} com sucesso`,
      })
      fetchDifferentiators()
    } catch (error) {
      console.error("Error toggling published:", error)
      toast({
        title: "Erro",
        description: "Erro ao alterar status do diferencial",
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
          <h2 className="text-lg font-semibold">Diferenciais</h2>
          <p className="text-sm text-gray-600">
            {differentiators.length} diferencial{differentiators.length !== 1 ? "is" : ""} cadastrado
            {differentiators.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Diferencial
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {differentiators.map((differentiator) => (
          <Card key={differentiator.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{differentiator.title}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{differentiator.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={differentiator.published ? "default" : "secondary"}>
                    {differentiator.published ? "Publicado" : "Rascunho"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleTogglePublished(differentiator.id, differentiator.published)}
                >
                  {differentiator.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingDifferentiator(differentiator)
                    setModalOpen(true)
                  }}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(differentiator.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {differentiators.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Nenhum diferencial cadastrado ainda.</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Criar primeiro diferencial
            </Button>
          </CardContent>
        </Card>
      )}

      <DifferentiatorModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingDifferentiator(null)
        }}
        differentiator={editingDifferentiator}
        onSuccess={() => {
          fetchDifferentiators()
          setModalOpen(false)
          setEditingDifferentiator(null)
        }}
      />
    </div>
  )
}

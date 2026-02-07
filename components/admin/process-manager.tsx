"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { ProcessModal } from "./process-modal"
import { useToast } from "@/hooks/use-toast"
import type { ProcessStep } from "@/lib/supabase/types"

export function ProcessManager() {
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingStep, setEditingStep] = useState<ProcessStep | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchProcessSteps()
  }, [])

  const fetchProcessSteps = async () => {
    try {
      const { data, error } = await supabase.from("process_steps").select("*").order("step_number")

      if (error) throw error
      setProcessSteps(data || [])
    } catch (error) {
      console.error("Error fetching process steps:", error)
      toast({
        title: "Erro",
        description: "Erro ao carregar etapas do processo",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir esta etapa?")) return

    try {
      const { error } = await supabase.from("process_steps").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Etapa excluída com sucesso",
      })
      fetchProcessSteps()
    } catch (error) {
      console.error("Error deleting process step:", error)
      toast({
        title: "Erro",
        description: "Erro ao excluir etapa",
        variant: "destructive",
      })
    }
  }

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const { error } = await supabase.from("process_steps").update({ published: !published }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Etapa ${!published ? "publicada" : "despublicada"} com sucesso`,
      })
      fetchProcessSteps()
    } catch (error) {
      console.error("Error toggling published:", error)
      toast({
        title: "Erro",
        description: "Erro ao alterar status da etapa",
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
          <h2 className="text-lg font-semibold">Etapas do Processo</h2>
          <p className="text-sm text-gray-600">
            {processSteps.length} etapa{processSteps.length !== 1 ? "s" : ""} cadastrada
            {processSteps.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Etapa
        </Button>
      </div>

      <div className="grid gap-4">
        {processSteps.map((step) => (
          <Card key={step.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#35D0C4] text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {step.step_number}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={step.published ? "default" : "secondary"}>
                    {step.published ? "Publicado" : "Rascunho"}
                  </Badge>
                  <Button variant="ghost" size="sm" onClick={() => handleTogglePublished(step.id, step.published)}>
                    {step.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingStep(step)
                      setModalOpen(true)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(step.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {processSteps.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Nenhuma etapa cadastrada ainda.</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Criar primeira etapa
            </Button>
          </CardContent>
        </Card>
      )}

      <ProcessModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingStep(null)
        }}
        step={editingStep}
        onSuccess={() => {
          fetchProcessSteps()
          setModalOpen(false)
          setEditingStep(null)
        }}
      />
    </div>
  )
}

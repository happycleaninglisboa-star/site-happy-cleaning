"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { FaqModal } from "./faq-modal"
import { useToast } from "@/hooks/use-toast"
import type { Faq } from "@/lib/supabase/types"

export function FaqsManager() {
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchFaqs()
  }, [])

  const fetchFaqs = async () => {
    try {
      const { data, error } = await supabase.from("faqs").select("*").order("sort_order")

      if (error) throw error
      setFaqs(data || [])
    } catch (error) {
      console.error("Error fetching faqs:", error)
      toast({
        title: "Erro",
        description: "Erro ao carregar perguntas frequentes",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir esta pergunta?")) return

    try {
      const { error } = await supabase.from("faqs").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Pergunta excluída com sucesso",
      })
      fetchFaqs()
    } catch (error) {
      console.error("Error deleting faq:", error)
      toast({
        title: "Erro",
        description: "Erro ao excluir pergunta",
        variant: "destructive",
      })
    }
  }

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const { error } = await supabase.from("faqs").update({ published: !published }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Pergunta ${!published ? "publicada" : "despublicada"} com sucesso`,
      })
      fetchFaqs()
    } catch (error) {
      console.error("Error toggling published:", error)
      toast({
        title: "Erro",
        description: "Erro ao alterar status da pergunta",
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
          <h2 className="text-lg font-semibold">Perguntas Frequentes</h2>
          <p className="text-sm text-gray-600">
            {faqs.length} pergunta{faqs.length !== 1 ? "s" : ""} cadastrada{faqs.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Pergunta
        </Button>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                  <p className="text-sm text-gray-600 mt-2">{faq.answer}</p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge variant={faq.published ? "default" : "secondary"}>
                    {faq.published ? "Publicado" : "Rascunho"}
                  </Badge>
                  <Button variant="ghost" size="sm" onClick={() => handleTogglePublished(faq.id, faq.published)}>
                    {faq.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingFaq(faq)
                      setModalOpen(true)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(faq.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {faqs.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Nenhuma pergunta cadastrada ainda.</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Criar primeira pergunta
            </Button>
          </CardContent>
        </Card>
      )}

      <FaqModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingFaq(null)
        }}
        faq={editingFaq}
        onSuccess={() => {
          fetchFaqs()
          setModalOpen(false)
          setEditingFaq(null)
        }}
      />
    </div>
  )
}

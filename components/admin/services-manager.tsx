"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Plus, Edit, Trash2, Eye, EyeOff, Loader2, ImageIcon } from "lucide-react"
import type { Service } from "@/lib/supabase/types"
import { ServiceModal } from "./service-modal"

export function ServicesManager() {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async () => {
    try {
      const { data, error } = await supabase.from("services").select("*").order("sort_order")

      if (error) throw error
      setServices(data || [])
    } catch (error) {
      console.error("Erro ao carregar serviços:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar os serviços",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleTogglePublished = async (service: Service) => {
    try {
      const { error } = await supabase.from("services").update({ published: !service.published }).eq("id", service.id)

      if (error) throw error

      setServices(services.map((s) => (s.id === service.id ? { ...s, published: !s.published } : s)))

      toast({
        title: "Sucesso",
        description: `Serviço ${!service.published ? "publicado" : "despublicado"} com sucesso!`,
      })
    } catch (error) {
      console.error("Erro ao atualizar serviço:", error)
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o serviço",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async (service: Service) => {
    if (!confirm("Tem certeza que deseja excluir este serviço?")) return

    try {
      const { error } = await supabase.from("services").delete().eq("id", service.id)

      if (error) throw error

      setServices(services.filter((s) => s.id !== service.id))

      toast({
        title: "Sucesso",
        description: "Serviço excluído com sucesso!",
      })
    } catch (error) {
      console.error("Erro ao excluir serviço:", error)
      toast({
        title: "Erro",
        description: "Não foi possível excluir o serviço",
        variant: "destructive",
      })
    }
  }

  const handleSaveService = async (serviceData: Partial<Service>) => {
    try {
      if (selectedService) {
        // Update existing service
        const { error } = await supabase
          .from("services")
          .update({ ...serviceData, updated_at: new Date().toISOString() })
          .eq("id", selectedService.id)

        if (error) throw error

        setServices(services.map((s) => (s.id === selectedService.id ? { ...s, ...serviceData } : s)))
      } else {
        // Create new service
        const maxSortOrder = Math.max(...services.map((s) => s.sort_order), 0)
        const { data, error } = await supabase
          .from("services")
          .insert({
            ...serviceData,
            sort_order: maxSortOrder + 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .select()
          .single()

        if (error) throw error
        if (data) setServices([...services, data])
      }

      setIsModalOpen(false)
      setSelectedService(null)

      toast({
        title: "Sucesso",
        description: `Serviço ${selectedService ? "atualizado" : "criado"} com sucesso!`,
      })
    } catch (error) {
      console.error("Erro ao salvar serviço:", error)
      toast({
        title: "Erro",
        description: "Não foi possível salvar o serviço",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">Lista de Serviços</h2>
            <p className="text-gray-600">Total: {services.length} serviços</p>
          </div>
          <Button
            onClick={() => {
              setSelectedService(null)
              setIsModalOpen(true)
            }}
            className="bg-[#35D0C4] hover:bg-[#2BB8AC]"
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo Serviço
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <Card key={service.id} className="relative">
              {service.image_url && (
                <div className="w-full h-32 bg-gray-100 overflow-hidden rounded-t-lg">
                  <img
                    src={service.image_url || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = "none"
                    }}
                  />
                </div>
              )}
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <Badge variant={service.published ? "default" : "secondary"}>
                    {service.published ? "Publicado" : "Rascunho"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.description}</p>
                {!service.image_url && (
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <ImageIcon className="h-3 w-3" />
                    <span>Sem imagem</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedService(service)
                        setIsModalOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleTogglePublished(service)}>
                      {service.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(service)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <span className="text-xs text-gray-500">#{service.sort_order}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {services.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-4">Nenhum serviço cadastrado ainda</p>
              <Button
                onClick={() => {
                  setSelectedService(null)
                  setIsModalOpen(true)
                }}
                className="bg-[#35D0C4] hover:bg-[#2BB8AC]"
              >
                <Plus className="mr-2 h-4 w-4" />
                Criar Primeiro Serviço
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedService(null)
        }}
        service={selectedService}
        onSave={handleSaveService}
      />
    </>
  )
}

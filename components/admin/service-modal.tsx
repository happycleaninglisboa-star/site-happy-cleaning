"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// Added Upload and ImageIcon for image functionality
import { Loader2, Save, ImageIcon } from "lucide-react"
import type { Service } from "@/lib/supabase/types"

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  service: Service | null
  onSave: (service: Partial<Service>) => Promise<void>
}

const iconOptions = [
  { value: "home", label: "Casa" },
  { value: "building", label: "Prédio" },
  { value: "sparkles", label: "Brilho" },
  { value: "droplets", label: "Água" },
  { value: "wind", label: "Vento" },
  { value: "shield-check", label: "Proteção" },
  { value: "clock", label: "Relógio" },
  { value: "star", label: "Estrela" },
]

export function ServiceModal({ isOpen, onClose, service, onSave }: ServiceModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon_name: "home",
    published: true,
    image_url: "",
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (service) {
      setFormData({
        title: service.title,
        description: service.description,
        icon_name: service.icon_name,
        published: service.published,
        image_url: service.image_url || "",
      })
    } else {
      setFormData({
        title: "",
        description: "",
        icon_name: "home",
        published: true,
        image_url: "",
      })
    }
  }, [service])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      await onSave(formData)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{service ? "Editar Serviço" : "Novo Serviço"}</DialogTitle>
          <DialogDescription>
            {service ? "Atualize as informações do serviço" : "Adicione um novo serviço à sua lista"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Nome do serviço"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva o serviço oferecido"
              rows={3}
              required
            />
          </div>

          <div>
            <Label htmlFor="image_url">Imagem do Serviço</Label>
            <div className="space-y-2">
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="URL da imagem ou deixe vazio para usar placeholder"
              />
              {formData.image_url && (
                <div className="relative w-full h-32 bg-gray-100 rounded-md overflow-hidden">
                  <ImageIcon
                    src={formData.image_url || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg?height=128&width=200&text=Erro+ao+carregar"
                    }}
                  />
                </div>
              )}
              <p className="text-xs text-gray-500">
                Cole a URL de uma imagem ou use um serviço como Unsplash. Exemplo: https://images.unsplash.com/photo-...
              </p>
            </div>
          </div>

          <div>
            <Label htmlFor="icon_name">Ícone</Label>
            <Select
              value={formData.icon_name}
              onValueChange={(value) => setFormData({ ...formData, icon_name: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um ícone" />
              </SelectTrigger>
              <SelectContent>
                {iconOptions.map((icon) => (
                  <SelectItem key={icon.value} value={icon.value}>
                    {icon.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="published"
              checked={formData.published}
              onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
            />
            <Label htmlFor="published">Publicar serviço</Label>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSaving} className="bg-[#35D0C4] hover:bg-[#2BB8AC]">
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Salvar
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

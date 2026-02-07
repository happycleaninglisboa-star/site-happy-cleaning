"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Save } from "lucide-react"
import { FileUpload } from "@/components/ui/file-upload"
import { uploadFile, deleteFile, getFilePathFromUrl } from "@/lib/supabase/storage"
import type { SiteSettings } from "@/lib/supabase/types"

export function SiteSettingsForm() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase.from("site_settings").select("*").single()

      if (error && error.code !== "PGRST116") {
        throw error
      }

      setSettings(
        data || {
          id: 1,
          brand_name: "Happy Cleaning",
          hero_headline: "Limpeza Profissional",
          hero_subheadline: "Deixe sua casa brilhando",
          service_area: "Lisboa e arredores",
          whatsapp_number: "+351912345678",
          whatsapp_prefill: "Olá! Quero orçamento.",
          hero_background: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      )
    } catch (error) {
      console.error("Erro ao carregar configurações:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar as configurações",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!settings) return

    setIsSaving(true)

    try {
      const { error } = await supabase.from("site_settings").upsert({
        ...settings,
        updated_at: new Date().toISOString(),
      })

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Configurações salvas com sucesso!",
      })
    } catch (error) {
      console.error("Erro ao salvar:", error)
      toast({
        title: "Erro",
        description: "Não foi possível salvar as configurações",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const updateField = (field: keyof SiteSettings, value: string | null) => {
    if (!settings) return
    setSettings({ ...settings, [field]: value })
  }

  const handleHeroImageUpload = async (file: File) => {
    const result = await uploadFile(file, "public-assets", "hero")

    if (result.url) {
      updateField("hero_background", result.url)
      toast({
        title: "Sucesso",
        description: "Imagem de fundo enviada com sucesso!",
      })
    }

    return result
  }

  const handleHeroImageRemove = async () => {
    if (!settings?.hero_background) return

    const filePath = getFilePathFromUrl(settings.hero_background, "public-assets")
    if (filePath) {
      await deleteFile("public-assets", filePath)
    }

    updateField("hero_background", null)
    toast({
      title: "Sucesso",
      description: "Imagem de fundo removida com sucesso!",
    })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!settings) return null

  return (
    <form onSubmit={handleSave}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informações Básicas</CardTitle>
            <CardDescription>Configure as informações principais do seu site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="brand_name">Nome da Marca</Label>
                <Input
                  id="brand_name"
                  value={settings.brand_name}
                  onChange={(e) => updateField("brand_name", e.target.value)}
                  placeholder="Happy Cleaning"
                />
              </div>
              <div>
                <Label htmlFor="service_area">Área de Atuação</Label>
                <Input
                  id="service_area"
                  value={settings.service_area}
                  onChange={(e) => updateField("service_area", e.target.value)}
                  placeholder="Lisboa e arredores"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Seção Hero</CardTitle>
            <CardDescription>Configure o texto principal da página inicial</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="hero_headline">Título Principal</Label>
              <Input
                id="hero_headline"
                value={settings.hero_headline}
                onChange={(e) => updateField("hero_headline", e.target.value)}
                placeholder="Limpeza Profissional"
              />
            </div>
            <div>
              <Label htmlFor="hero_subheadline">Subtítulo</Label>
              <Input
                id="hero_subheadline"
                value={settings.hero_subheadline}
                onChange={(e) => updateField("hero_subheadline", e.target.value)}
                placeholder="Deixe sua casa brilhando"
              />
            </div>
            <div>
              <Label>Imagem de Fundo</Label>
              <FileUpload
                onUpload={handleHeroImageUpload}
                currentUrl={settings.hero_background}
                onRemove={handleHeroImageRemove}
                accept="image/*"
                maxSize={5}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>WhatsApp</CardTitle>
            <CardDescription>Configure o contato via WhatsApp</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="whatsapp_number">Número do WhatsApp</Label>
              <Input
                id="whatsapp_number"
                value={settings.whatsapp_number}
                onChange={(e) => updateField("whatsapp_number", e.target.value)}
                placeholder="+351912345678"
              />
            </div>
            <div>
              <Label htmlFor="whatsapp_prefill">Mensagem Pré-definida</Label>
              <Textarea
                id="whatsapp_prefill"
                value={settings.whatsapp_prefill}
                onChange={(e) => updateField("whatsapp_prefill", e.target.value)}
                placeholder="Olá! Quero orçamento."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSaving} className="bg-[#35D0C4] hover:bg-[#2BB8AC]">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Salvar Configurações
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createBrowserClient } from "@/lib/supabase/client"
import { toast } from "sonner"

interface HeroContent {
  id: number
  title: string
  subtitle: string
  background_image: string
  cta_primary_text: string
  cta_secondary_text: string
}

interface ProcessStep {
  id: number
  step_number: number
  title: string
  description: string
  published: boolean
  order_index: number
}

interface AboutContent {
  id: number
  title: string
  content: string
  happy_living_link: string
  background_color: string
}

interface DifferentiatorsContent {
  id: number
  title: string
  subtitle: string
  background_image: string
}

interface ContactContent {
  id: number
  title: string
  subtitle: string
  background_image: string
  phone: string
  email: string
  whatsapp: string
  address: string
}

export function ContentManagement() {
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null)
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>([])
  const [aboutContent, setAboutContent] = useState<AboutContent | null>(null)
  const [differentiatorsContent, setDifferentiatorsContent] = useState<DifferentiatorsContent | null>(null)
  const [contactContent, setContactContent] = useState<ContactContent | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const supabase = createBrowserClient()

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      const [heroRes, stepsRes, aboutRes, diffRes, contactRes] = await Promise.all([
        supabase.from("hero_content").select("*").single(),
        supabase.from("process_steps").select("*").order("order_index"),
        supabase.from("about_content").select("*").single(),
        supabase.from("differentiators_content").select("*").single(),
        supabase.from("contact_content").select("*").single(),
      ])

      if (heroRes.data) setHeroContent(heroRes.data)
      if (stepsRes.data) setProcessSteps(stepsRes.data)
      if (aboutRes.data) setAboutContent(aboutRes.data)
      if (diffRes.data) setDifferentiatorsContent(diffRes.data)
      if (contactRes.data) setContactContent(contactRes.data)
    } catch (error) {
      console.error("Error loading content:", error)
      toast.error("Erro ao carregar conteúdo")
    } finally {
      setIsLoading(false)
    }
  }

  const saveHeroContent = async () => {
    if (!heroContent) return

    try {
      const { error } = await supabase.from("hero_content").update(heroContent).eq("id", heroContent.id)

      if (error) throw error
      toast.success("Conteúdo do hero atualizado com sucesso!")
    } catch (error) {
      console.error("Error saving hero content:", error)
      toast.error("Erro ao salvar conteúdo do hero")
    }
  }

  const saveAboutContent = async () => {
    if (!aboutContent) return

    try {
      const { error } = await supabase.from("about_content").update(aboutContent).eq("id", aboutContent.id)

      if (error) throw error
      toast.success('Conteúdo "Quem Somos" atualizado com sucesso!')
    } catch (error) {
      console.error("Error saving about content:", error)
      toast.error('Erro ao salvar conteúdo "Quem Somos"')
    }
  }

  if (isLoading) {
    return <div className="p-6">Carregando...</div>
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão de Conteúdo</h1>
          <p className="text-gray-600">Gerencie todo o conteúdo do seu site</p>
        </div>

        <Tabs defaultValue="hero" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="hero">Hero</TabsTrigger>
            <TabsTrigger value="about">Quem Somos</TabsTrigger>
            <TabsTrigger value="process">Como Trabalhamos</TabsTrigger>
            <TabsTrigger value="differentiators">Diferenciais</TabsTrigger>
            <TabsTrigger value="contact">Contato</TabsTrigger>
          </TabsList>

          <TabsContent value="hero">
            <Card>
              <CardHeader>
                <CardTitle>Seção Hero</CardTitle>
                <CardDescription>Gerencie o conteúdo da seção principal</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {heroContent && (
                  <>
                    <div>
                      <Label htmlFor="hero-title">Título</Label>
                      <Input
                        id="hero-title"
                        value={heroContent.title}
                        onChange={(e) => setHeroContent({ ...heroContent, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-subtitle">Subtítulo</Label>
                      <Textarea
                        id="hero-subtitle"
                        value={heroContent.subtitle}
                        onChange={(e) => setHeroContent({ ...heroContent, subtitle: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cta-primary">Botão Primário</Label>
                        <Input
                          id="cta-primary"
                          value={heroContent.cta_primary_text}
                          onChange={(e) => setHeroContent({ ...heroContent, cta_primary_text: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cta-secondary">Botão Secundário</Label>
                        <Input
                          id="cta-secondary"
                          value={heroContent.cta_secondary_text}
                          onChange={(e) => setHeroContent({ ...heroContent, cta_secondary_text: e.target.value })}
                        />
                      </div>
                    </div>
                    <Button onClick={saveHeroContent}>Salvar Alterações</Button>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about">
            <Card>
              <CardHeader>
                <CardTitle>Seção Quem Somos</CardTitle>
                <CardDescription>Gerencie o conteúdo da seção sobre a empresa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aboutContent && (
                  <>
                    <div>
                      <Label htmlFor="about-title">Título</Label>
                      <Input
                        id="about-title"
                        value={aboutContent.title}
                        onChange={(e) => setAboutContent({ ...aboutContent, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="about-content">Conteúdo</Label>
                      <Textarea
                        id="about-content"
                        rows={8}
                        value={aboutContent.content}
                        onChange={(e) => setAboutContent({ ...aboutContent, content: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="happy-living-link">Link Happy Living</Label>
                      <Input
                        id="happy-living-link"
                        value={aboutContent.happy_living_link}
                        onChange={(e) => setAboutContent({ ...aboutContent, happy_living_link: e.target.value })}
                      />
                    </div>
                    <Button onClick={saveAboutContent}>Salvar Alterações</Button>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="process">
            <Card>
              <CardHeader>
                <CardTitle>Como Trabalhamos</CardTitle>
                <CardDescription>Gerencie os passos do processo</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Funcionalidade em desenvolvimento</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="differentiators">
            <Card>
              <CardHeader>
                <CardTitle>Diferenciais</CardTitle>
                <CardDescription>Gerencie a seção de diferenciais</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Funcionalidade em desenvolvimento</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card>
              <CardHeader>
                <CardTitle>Contato</CardTitle>
                <CardDescription>Gerencie informações de contato</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Funcionalidade em desenvolvimento</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

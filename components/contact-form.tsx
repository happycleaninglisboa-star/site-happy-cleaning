"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { trackContactFormSubmit } from "@/components/analytics/google-analytics"
import { trackPixelLead } from "@/components/analytics/meta-pixel"
import type { Service } from "@/lib/supabase/types"

interface FormData {
  name: string
  email: string
  phone: string
  city: string
  service_type: string
  message: string
  gdpr_consent: boolean
}

export function ContactForm() {
  const [services, setServices] = useState<Service[]>([])
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    city: "",
    service_type: "",
    message: "",
    gdpr_consent: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchServices = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true })

      if (error) {
        console.error("Error fetching services:", error)
        return
      }

      setServices(data || [])
    }

    fetchServices()
  }, [])

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (error) setError(null)
  }

  const validateForm = (): string | null => {
    if (!formData.name.trim()) return "Nome é obrigatório"
    if (!formData.email.trim()) return "Email é obrigatório"
    if (!formData.phone.trim()) return "Telefone é obrigatório"
    if (!formData.gdpr_consent) return "Você deve aceitar os termos de privacidade"

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) return "Email inválido"

    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setIsSubmitting(true)

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("contact_leads").insert({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        city: formData.city.trim() || null,
        service_type: formData.service_type || null,
        message: formData.message.trim() || null,
        gdpr_consent: formData.gdpr_consent,
        status: "new",
      })

      if (insertError) throw insertError

      // Track form submission with Google Analytics
      trackContactFormSubmit(formData.service_type)

      // Track lead with Meta Pixel
      trackPixelLead(formData.service_type)

      setIsSuccess(true)

      // Scroll to success state
      setTimeout(() => {
        document.querySelector("#sucesso")?.scrollIntoView({ behavior: "smooth" })
      }, 100)
    } catch (err) {
      console.error("Error submitting form:", err)
      setError("Erro ao enviar formulário. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div id="sucesso" className="text-center py-12">
        <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-green-50">
          <CardContent className="p-12">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h3 className="font-serif font-bold text-2xl text-foreground mb-4">Mensagem Enviada!</h3>
            <p className="text-muted-foreground text-lg mb-6">
              Obrigado pelo seu interesse! Entraremos em contato em breve para fornecer seu orçamento personalizado.
            </p>
            <Button
              onClick={() => {
                setIsSuccess(false)
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  city: "",
                  service_type: "",
                  message: "",
                  gdpr_consent: false,
                })
              }}
              variant="outline"
              className="rounded-2xl"
            >
              Enviar Nova Mensagem
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-foreground">
                Nome Completo *
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Seu nome completo"
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="seu@email.com"
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
                required
              />
            </div>
          </div>

          {/* Phone and City */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                Telefone/WhatsApp *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+351 987 654 321"
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm font-medium text-foreground">
                Cidade
              </Label>
              <Input
                id="city"
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                placeholder="Sua cidade"
                className="rounded-xl border-border focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Service Type */}
          <div className="space-y-2">
            <Label htmlFor="service_type" className="text-sm font-medium text-foreground">
              Tipo de Serviço
            </Label>
            <Select value={formData.service_type} onValueChange={(value) => handleInputChange("service_type", value)}>
              <SelectTrigger className="rounded-xl border-border focus:ring-primary focus:border-primary">
                <SelectValue placeholder="Selecione o tipo de serviço" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.title}>
                    {service.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium text-foreground">
              Mensagem
            </Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              placeholder="Descreva suas necessidades, tamanho do ambiente, frequência desejada, etc."
              rows={4}
              className="rounded-xl border-border focus:ring-primary focus:border-primary resize-none"
            />
          </div>

          {/* GDPR Consent */}
          <div className="flex items-start space-x-3">
            <Checkbox
              id="gdpr_consent"
              checked={formData.gdpr_consent}
              onCheckedChange={(checked) => handleInputChange("gdpr_consent", checked as boolean)}
              className="mt-1"
            />
            <Label htmlFor="gdpr_consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
              Concordo em fornecer meus dados pessoais para que a Happy Cleaning possa entrar em contato comigo sobre os
              serviços solicitados. Seus dados serão tratados de acordo com nossa política de privacidade. *
            </Label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              "Solicitar Orçamento"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

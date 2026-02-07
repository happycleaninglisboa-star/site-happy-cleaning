"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { trackWhatsAppClick } from "@/components/analytics/google-analytics"

interface WhatsAppButtonProps {
  phoneNumber: string
  message?: string
}

export function WhatsAppButton({ phoneNumber, message = "Olá! Quero orçamento." }: WhatsAppButtonProps) {
  const normalizePhoneNumber = (phone: string) => {
    // Remove all non-numeric characters
    return phone.replace(/\D/g, "")
  }

  const handleWhatsAppClick = () => {
    trackWhatsAppClick("floating_button")

    const normalizedPhone = normalizePhoneNumber(phoneNumber)
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${normalizedPhone}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      size="lg"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 p-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  )
}

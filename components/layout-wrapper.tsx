import type React from "react"
import { Navigation } from "./navigation"
import { WhatsAppButton } from "./whatsapp-button"

interface LayoutWrapperProps {
  children: React.ReactNode
  whatsappNumber?: string
  whatsappMessage?: string
}

export function LayoutWrapper({ children, whatsappNumber = "5511999999999", whatsappMessage }: LayoutWrapperProps) {
  return (
    <>
      <Navigation />
      <main className="pt-16">{children}</main>
      <WhatsAppButton phoneNumber={whatsappNumber} message={whatsappMessage} />
    </>
  )
}

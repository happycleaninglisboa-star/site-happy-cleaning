"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { LogOut, Home } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"

interface AdminNavbarProps {
  userEmail?: string
}

export function AdminNavbar({ userEmail }: AdminNavbarProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = createClient()

    try {
      await supabase.auth.signOut()
      router.push("/admin/login")
    } catch (error) {
      console.error("Erro ao fazer logout:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  const getBreadcrumb = () => {
    if (pathname === "/admin") return "Dashboard"
    if (pathname.includes("/admin/")) {
      const section = pathname.split("/admin/")[1]
      const sectionNames: Record<string, string> = {
        "site-settings": "Configurações do Site",
        services: "Serviços",
        process: "Processo",
        differentiators: "Diferenciais",
        testimonials: "Testemunhos",
        gallery: "Galeria",
        faqs: "FAQ",
        leads: "Leads",
        setup: "Configuração Inicial",
      }
      return sectionNames[section] || section
    }
    return "Admin"
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/")}
            className="text-gray-600 hover:text-gray-900"
          >
            <Home className="h-4 w-4 mr-2" />
            Ver Site
          </Button>
          <div className="text-sm text-gray-500">
            <span className="text-gray-800 font-semibold">Happy Cleaning</span>
            <span className="mx-2">/</span>
            <span>{getBreadcrumb()}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {userEmail && <span className="text-sm text-gray-600">{userEmail}</span>}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-gray-600 hover:text-gray-900 bg-transparent"
          >
            <LogOut className="h-4 w-4 mr-2" />
            {isLoggingOut ? "Saindo..." : "Sair"}
          </Button>
        </div>
      </div>
    </header>
  )
}

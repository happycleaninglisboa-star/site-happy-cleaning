"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Settings,
  Briefcase,
  GitBranch,
  Star,
  MessageSquare,
  ImageIcon,
  HelpCircle,
  Users,
  BarChart3,
  Images,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: BarChart3,
  },
  {
    title: "Configurações",
    href: "/admin/site-settings",
    icon: Settings,
  },
  {
    title: "Serviços",
    href: "/admin/services",
    icon: Briefcase,
  },
  {
    title: "Processo",
    href: "/admin/process",
    icon: GitBranch,
  },
  {
    title: "Diferenciais",
    href: "/admin/differentiators",
    icon: Star,
  },
  {
    title: "Testemunhos",
    href: "/admin/testimonials",
    icon: MessageSquare,
  },
  {
    title: "Galeria",
    href: "/admin/gallery",
    icon: ImageIcon,
  },
  {
    title: "Imagens de Seções",
    href: "/admin/section-images",
    icon: Images,
  },
  {
    title: "FAQ",
    href: "/admin/faqs",
    icon: HelpCircle,
  },
  {
    title: "Leads",
    href: "/admin/leads",
    icon: Users,
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <div className="space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Button
              key={item.href}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start",
                isActive && "bg-[#35D0C4] hover:bg-[#2BB8AC] text-white",
                !isActive && "text-gray-700 hover:text-gray-900 hover:bg-gray-100",
              )}
              asChild
            >
              <Link href={item.href}>
                <Icon className="mr-2 h-4 w-4" />
                {item.title}
              </Link>
            </Button>
          )
        })}
      </div>
    </div>
  )
}

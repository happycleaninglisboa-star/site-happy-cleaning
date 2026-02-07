import type React from "react"
import type { Metadata } from "next"
import { AdminAuthWrapper } from "@/components/admin-auth-wrapper"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminDataProvider } from "@/contexts/admin-data-context"

export const metadata: Metadata = {
  title: "Admin - Happy Cleaning",
  description: "Painel administrativo do Happy Cleaning",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isPublicAdminPage =
    typeof window !== "undefined" &&
    (window.location.pathname === "/admin/login" || window.location.pathname === "/admin/setup")

  if (isPublicAdminPage) {
    return <>{children}</>
  }

  return (
    <AdminAuthWrapper>
      <AdminDataProvider>
        <div className="flex h-screen bg-gray-50">
          <AdminSidebar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </AdminDataProvider>
    </AdminAuthWrapper>
  )
}

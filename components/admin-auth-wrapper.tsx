import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminNavbar } from "./admin-navbar"

interface AdminAuthWrapperProps {
  children: React.ReactNode
}

export async function AdminAuthWrapper({ children }: AdminAuthWrapperProps) {
  const supabase = await createClient()

  // Check if user is authenticated
  const { data: authData, error: authError } = await supabase.auth.getUser()

  if (authError || !authData?.user) {
    redirect("/admin/login")
  }

  // Check if user is admin
  const { data: profile, error: profileError } = await supabase
    .from("user_profiles")
    .select("is_admin")
    .eq("user_id", authData.user.id)
    .single()

  if (profileError || !profile?.is_admin) {
    // Sign out and redirect if not admin
    await supabase.auth.signOut()
    redirect("/admin/login")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar userEmail={authData.user.email} />
      <main className="p-6">{children}</main>
    </div>
  )
}

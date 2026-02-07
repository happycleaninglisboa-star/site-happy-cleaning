import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AdminSetupForm } from "@/components/admin/admin-setup-form"

export default async function AdminSetupPage() {
  const supabase = await createClient()

  // Check if any admin users exist
  const { data: adminExists } = await supabase
    .from("user_profiles")
    .select("user_id")
    .eq("is_admin", true)
    .limit(1)
    .single()

  // If admin exists, redirect to login
  if (adminExists) {
    redirect("/admin/login")
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Happy Cleaning</h1>
          <p className="text-gray-600">Configuração Inicial do Administrador</p>
        </div>
        <AdminSetupForm />
      </div>
    </div>
  )
}

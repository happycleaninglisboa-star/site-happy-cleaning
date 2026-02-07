"use client"

import type React from "react"
import { useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    console.log("[v0] Admin login page loaded")
    const supabase = createClient()

    // Check if we can connect to Supabase
    supabase.auth.getSession().then(({ data, error }) => {
      console.log("[v0] Current session:", data.session ? "exists" : "none")
      if (error) console.log("[v0] Session error:", error.message)
    })
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    console.log("[v0] Attempting login for:", email)

    try {
      // Sign in with email and password
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      console.log("[v0] Auth result:", authData.user ? "success" : "failed")
      if (authError) {
        console.log("[v0] Auth error:", authError.message)
        throw authError
      }

      // Check if user is admin
      console.log("[v0] Checking admin status for user:", authData.user.id)
      const { data: profile, error: profileError } = await supabase
        .from("user_profiles")
        .select("is_admin")
        .eq("user_id", authData.user.id)
        .single()

      console.log("[v0] Profile result:", profile)
      if (profileError) {
        console.log("[v0] Profile error:", profileError.message)
      }

      if (profileError || !profile?.is_admin) {
        // Sign out if not admin
        await supabase.auth.signOut()
        console.log("[v0] User is not admin, signed out")
        throw new Error("Acesso negado. Você não tem permissão de administrador.")
      }

      console.log("[v0] Admin login successful, redirecting to /admin")
      // Redirect to admin dashboard
      router.push("/admin")
    } catch (error: unknown) {
      console.log("[v0] Login error:", error)
      setError(error instanceof Error ? error.message : "Ocorreu um erro")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gray-50">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Happy Cleaning</h1>
            <p className="text-gray-600">Painel Administrativo</p>
            <p className="text-xs text-gray-600 mt-2">
              Primeira vez?{" "}
              <a href="/admin/setup" className="text-blue-600 hover:text-blue-800 hover:underline font-medium">
                Configure o administrador
              </a>
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Login Admin</CardTitle>
              <CardDescription>Entre com suas credenciais de administrador</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@happycleaning.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Senha</Label>
                      <Link
                        href="/admin/forgot-password"
                        className="text-sm text-[#2bb8ac] hover:text-[#16857a] hover:underline"
                      >
                        Esqueceu a senha?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error && (
                    <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">{error}</div>
                  )}
                  <Button
                    type="submit"
                    className="w-full bg-[#2bb8ac] hover:bg-[#16857a] text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? "Entrando..." : "Entrar"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

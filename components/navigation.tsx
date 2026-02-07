"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const navigationItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Como Trabalhamos" },
  { href: "#contato", label: "Contato" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10
      setIsScrolled(scrolled)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => handleNavClick("#")} className="transition-opacity hover:opacity-80">
              <Image
                src="/images/design-mode/logo_horizontal-03.png"
                alt="Happy Cleaning"
                width={200}
                height={50}
                className="h-12 w-auto"
                priority
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigationItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-3 py-2 text-sm font-medium transition-colors rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button
              onClick={() => handleNavClick("#contato")}
              className="font-medium text-white hover:opacity-90"
              style={{ backgroundColor: "#2bb8ac" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#259a8a")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2bb8ac")}
            >
              Pedir Orçamento
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="transition-colors hover:opacity-80 text-gray-700 hover:bg-gray-100"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg">
              {navigationItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="block px-3 py-2 text-base font-medium w-full text-left transition-colors rounded-lg hover:bg-gray-100 text-gray-900"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2">
                <Button
                  onClick={() => handleNavClick("#contato")}
                  className="w-full font-medium hover:opacity-90 text-white"
                  style={{ backgroundColor: "#2bb8ac" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#259a8a")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2bb8ac")}
                >
                  Pedir Orçamento
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

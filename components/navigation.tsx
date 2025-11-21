"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="SkinBloom" width={60} height={60} className="object-contain" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("historia")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Historia
            </button>
            <button
              onClick={() => scrollToSection("quienes-somos")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Quiénes Somos
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("valores")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Valores
            </button>
            <button
              onClick={() => scrollToSection("calidad")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Calidad
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Contacto
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("historia")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Historia
              </button>
              <button
                onClick={() => scrollToSection("quienes-somos")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Quiénes Somos
              </button>
              <button
                onClick={() => scrollToSection("productos")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Productos
              </button>
              <button
                onClick={() => scrollToSection("valores")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Valores
              </button>
              <button
                onClick={() => scrollToSection("calidad")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Calidad
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

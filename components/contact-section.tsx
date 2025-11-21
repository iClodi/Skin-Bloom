"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Store } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contacto" ref={sectionRef} className="py-24">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">Contacto</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Contáctanos para más información sobre nuestros productos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card
            className={`p-6 text-center bg-card border-border hover:shadow-lg transition-all hover:-translate-y-2 ${isVisible ? "animate-fade-in-up animation-delay-200" : "opacity-0"}`}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
              <Store className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Tienda Virtual</h3>
            <p className="text-sm text-muted-foreground">Compra online</p>
          </Card>

          <Card
            className={`p-6 text-center bg-card border-border hover:shadow-lg transition-all hover:-translate-y-2 ${isVisible ? "animate-fade-in-up animation-delay-400" : "opacity-0"}`}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-secondary/10 rounded-full mb-4">
              <Mail className="h-7 w-7 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">Correo Electrónico</h3>
            <p className="text-sm text-muted-foreground">contacto@skinbloom.com</p>
          </Card>

          <Card
            className={`p-6 text-center bg-card border-border hover:shadow-lg transition-all hover:-translate-y-2 ${isVisible ? "animate-fade-in-up animation-delay-600" : "opacity-0"}`}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 rounded-full mb-4">
              <Phone className="h-7 w-7 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">Teléfono</h3>
            <p className="text-sm text-muted-foreground">+52 (555) 123-4567</p>
          </Card>

          <Card
            className={`p-6 text-center bg-card border-border hover:shadow-lg transition-all hover:-translate-y-2 ${isVisible ? "animate-fade-in-up animation-delay-600" : "opacity-0"}`}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
              <MapPin className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Ubicación</h3>
            <p className="text-sm text-muted-foreground">Ciudad de México</p>
          </Card>
        </div>
      </div>
    </section>
  )
}

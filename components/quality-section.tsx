"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"

export function QualitySection() {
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
    <section id="calidad" ref={sectionRef} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-6">
              <Shield className="h-8 w-8 text-secondary" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">Política de Calidad</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <Card
            className={`p-8 md:p-12 bg-card border-border ${isVisible ? "animate-scale-in animation-delay-200" : "opacity-0"}`}
          >
            <p className="text-lg leading-relaxed mb-8 text-center">
              Nos comprometemos a elaborar productos seguros y consistentes, cumpliendo con buenas prácticas de
              manufactura y normas <span className="font-semibold text-foreground">ISO 9001:2015</span> e{" "}
              <span className="font-semibold text-foreground">ISO 22716</span>. Nuestro objetivo es la mejora continua y
              la satisfacción del cliente.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Ingredientes Puros</h4>
                  <p className="text-muted-foreground text-sm">
                    Utilizamos solo ingredientes naturales y sostenibles en nuestras formulaciones
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Elaboración Artesanal</h4>
                  <p className="text-muted-foreground text-sm">
                    Cada producto es cuidadosamente elaborado siguiendo altos estándares de calidad
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Compromiso Sostenible</h4>
                  <p className="text-muted-foreground text-sm">Procesos eco-amigables que respetan el medio ambiente</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Mejora Continua</h4>
                  <p className="text-muted-foreground text-sm">
                    Constantemente innovamos para ofrecer mejores productos
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

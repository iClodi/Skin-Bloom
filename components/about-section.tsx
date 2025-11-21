"use client"

import { useEffect, useRef, useState } from "react"
import { Target, Eye } from "lucide-react"
import { Card } from "@/components/ui/card"

export function AboutSection() {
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
    <section id="quienes-somos" ref={sectionRef} className="py-24">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">¿Quiénes Somos?</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Somos <span className="font-semibold text-foreground">Mia y Jerica</span>, dos jóvenes emprendedoras que
            decidimos crear la marca SkinBloom con el objetivo de ofrecer productos de calidad para el cuidado personal.
            Nuestra empresa se dedica a la elaboración y venta de jabones en barra y exfoliantes, ideales para mantener
            la piel limpia, suave y cuidada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card
            className={`p-8 bg-card border-border hover:shadow-lg transition-shadow ${isVisible ? "animate-fade-in-up animation-delay-200" : "opacity-0"}`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-secondary/20 rounded-full">
                <Target className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl">Misión</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Ser la marca preferida de cuidado personal que nutre la piel y el bienestar a través de la creación y
              distribución de nuestros productos. Nos comprometemos a utilizar ingredientes puros y sostenibles.
            </p>
          </Card>

          <Card
            className={`p-8 bg-card border-border hover:shadow-lg transition-shadow ${isVisible ? "animate-fade-in-up animation-delay-400" : "opacity-0"}`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl">Visión</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Convertirnos en una marca reconocida y exitosa a nivel nacional por nuestros productos naturales y
              artesanales, destacando por nuestra innovación constante en formulaciones ecológicas y nuestro compromiso
              inquebrantable con la sostenibilidad ambiental y social.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

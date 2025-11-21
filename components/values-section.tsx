"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Award, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ValuesSection() {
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

  const values = [
    {
      icon: Heart,
      title: "Responsabilidad",
      description: "Comprometidos con el bienestar de nuestros clientes y el medio ambiente",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Productos artesanales elaborados con los mejores ingredientes naturales",
      color: "text-secondary bg-secondary/10",
    },
    {
      icon: Zap,
      title: "Pasión",
      description: "Dedicación en cada producto para ofrecer el mejor cuidado para tu piel",
      color: "text-accent bg-accent/10",
    },
  ]

  return (
    <section id="valores" ref={sectionRef} className="py-24">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">Nuestros Valores</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Los principios que guían nuestro trabajo y compromiso con cada cliente
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card
                key={value.title}
                className={`p-8 text-center bg-card border-border hover:shadow-lg transition-all hover:-translate-y-2 ${
                  isVisible ? `animate-scale-in animation-delay-${(index + 2) * 200}` : "opacity-0"
                }`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${value.color} rounded-full mb-6`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Flower2 } from "lucide-react"

export function HistorySection() {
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
    <section id="historia" ref={sectionRef} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <Flower2 className="h-8 w-8 text-primary" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">Nuestra Historia</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div
            className={`space-y-6 text-lg leading-relaxed ${isVisible ? "animate-fade-in-up animation-delay-200" : "opacity-0"}`}
          >
            <p className="text-center md:text-left">
              La marca <span className="font-semibold text-primary">SkinBloom</span> surgió con la idea de crear
              productos que ayudaran a las personas a cuidar mejor su piel y mantenerla siempre limpia y suave. Todo
              comenzó con el deseo de ofrecer opciones de calidad que aporten frescura y bienestar al cuidado diario.
            </p>
            <p className="text-center md:text-left">
              Con ese propósito, decidimos enfocarnos en la elaboración y venta de jabones en barra y exfoliantes
              utilizándose 1 vez por semana, creando diferentes presentaciones para distintos gustos y necesidades.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

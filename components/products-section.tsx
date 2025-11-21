"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Sparkles } from "lucide-react"

export function ProductsSection() {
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
    <section id="productos" ref={sectionRef} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-6">
            <ShoppingBag className="h-8 w-8 text-secondary" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-balance mb-4">Nuestros Productos</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra colección de productos artesanales para el cuidado de tu piel
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <Card
            className={`overflow-hidden bg-card border-border hover:shadow-xl transition-all duration-300 ${isVisible ? "animate-scale-in animation-delay-200" : "opacity-0"}`}
          >
            <div className="relative h-80 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
              <Image
                src="/images/product-box-1.png"
                alt="Set de productos SkinBloom"
                fill
                className="object-contain p-8 hover:scale-110 transition-transform duration-500"
              />
              <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                <Sparkles className="h-3 w-3 mr-1" />
                Popular
              </Badge>
            </div>
            <div className="p-8">
              <h3 className="font-serif text-2xl mb-3">Set Completo de Cuidado</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Conjunto de jabones artesanales y exfoliantes naturales perfectos para tu rutina de cuidado personal.
                Incluye variedades para diferentes tipos de piel.
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-3xl font-bold text-primary">$460</span>
                  <span className="text-muted-foreground ml-2">MXN</span>
                </div>
              </div>
            </div>
          </Card>

          <Card
            className={`overflow-hidden bg-card border-border hover:shadow-xl transition-all duration-300 ${isVisible ? "animate-scale-in animation-delay-400" : "opacity-0"}`}
          >
            <div className="relative h-80 overflow-hidden bg-gradient-to-br from-accent/10 to-primary/10">
              <Image
                src="/images/product-box-2.png"
                alt="Caja regalo SkinBloom"
                fill
                className="object-contain p-8 hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="font-serif text-2xl mb-3">Caja Regalo Premium</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Presentación especial ideal para regalo. Incluye selección premium de jabones de masaje, exfoliantes
                corporales y crema hidratante natural.
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-3xl font-bold text-primary">$460</span>
                  <span className="text-muted-foreground ml-2">MXN</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className={`mt-12 text-center ${isVisible ? "animate-fade-in-up animation-delay-600" : "opacity-0"}`}>
          <p className="text-muted-foreground">
            Compra disponible a través de nuestra <span className="font-semibold text-foreground">tienda virtual</span>
          </p>
        </div>
      </div>
    </section>
  )
}

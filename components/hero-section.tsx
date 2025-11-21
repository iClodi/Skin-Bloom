"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToProducts = () => {
    const element = document.getElementById("productos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-block">
              <Image src="/images/logo.png" alt="SkinBloom Logo" width={200} height={200} className="object-contain" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-balance leading-tight">
              Cuidado Natural para tu <span className="text-primary">Piel</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Descubre la belleza de lo natural con nuestros jabones artesanales y exfoliantes. Productos elaborados con
              amor e ingredientes puros para el cuidado diario de tu piel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6"
                onClick={scrollToProducts}
              >
                Ver Productos
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-transparent"
                onClick={() => {
                  const element = document.getElementById("quienes-somos")
                  if (element) element.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Conocer Más
              </Button>
            </div>
          </div>

          <div className={`relative ${isVisible ? "animate-scale-in animation-delay-400" : "opacity-0"}`}>
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
              <Image
                src="/images/product-box-1.png"
                alt="SkinBloom Products"
                width={600}
                height={600}
                className="relative z-10 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <button
            onClick={scrollToProducts}
            className="text-muted-foreground hover:text-primary transition-colors animate-bounce"
            aria-label="Scroll down"
          >
            <ArrowDown className="h-8 w-8" />
          </button>
        </div>
      </div>
    </section>
  )
}

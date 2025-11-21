import Image from "next/image"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <Image src="/images/logo.png" alt="SkinBloom" width={80} height={80} className="object-contain" />
          <div className="text-center">
            <p className="text-muted-foreground mb-2">SkinBloom - Cuidado Natural para tu Piel</p>
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              Hecho con <Heart className="h-4 w-4 text-primary fill-primary" /> por Mia y Jerica
            </p>
          </div>
          <div className="text-sm text-muted-foreground">© 2025 SkinBloom. Todos los derechos reservados.</div>
        </div>
      </div>
    </footer>
  )
}

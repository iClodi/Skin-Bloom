import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { HistorySection } from "@/components/history-section"
import { AboutSection } from "@/components/about-section"
import { ProductsSection } from "@/components/products-section"
import { ValuesSection } from "@/components/values-section"
import { QualitySection } from "@/components/quality-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <HistorySection />
      <AboutSection />
      <ProductsSection />
      <ValuesSection />
      <QualitySection />
      <ContactSection />
      <Footer />
    </main>
  )
}

"use client"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MenuGallery } from "@/components/menu-gallery"
import { CustomerStories } from "@/components/customer-stories"
import { Gallery } from "@/components/gallery"
import { Footer } from "@/components/footer"


export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <MenuGallery />
      <CustomerStories />
      <Gallery />
      <Footer />
    </main>
  )
}

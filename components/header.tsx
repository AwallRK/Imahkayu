"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navigationItems = [
    { label: "Beranda", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Galeri", href: "#gallery" },
    { label: "Cerita Pelanggan", href: "#stories" },
    { label: "Kontak", href: "#footer" },
  ]

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent",
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-center h-16 lg:h-20 relative">
          {/* Left spacer for desktop nav */}
          <nav className="hidden md:flex items-center gap-8 absolute left-0">
            {navigationItems.slice(0, 3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "text-base md:text-lg font-semibold transition-colors relative group",
                  isScrolled
                    ? "text-foreground/80 hover:text-primary"
                    : "text-white hover:text-white/80"
                )}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Centered logo - replaced with image */}
          <motion.div className="flex-shrink-0" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <a
              href="#"
              className={cn("transition-colors flex items-center")}
              aria-label="Imah Kayu Home"
            >
              <img
                src="https://res.cloudinary.com/dabfgxhyk/image/upload/v1764843846/logo-imahkayu_1_a7jsmn.png"
                alt="Imah Kayu"
                className={cn(
                  "h-20 lg:h-24 mt-4 object-contain transition-all",
                  // optional subtle opacity change on scroll
                  isScrolled ? "opacity-100" : "opacity-95"
                )}
              />
            </a>
          </motion.div>

          {/* Right spacer for desktop nav */}
          <nav className="hidden md:flex items-center gap-8 absolute right-0">
            {navigationItems.slice(3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "text-base md:text-lg font-semibold transition-colors relative group",
                  isScrolled
                    ? "text-foreground/80 hover:text-primary"
                    : "text-white hover:text-white/80"
                )}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <motion.button
            className={cn("md:hidden p-2 absolute right-0", isScrolled ? "text-foreground" : "text-white")}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <motion.nav
            className="md:hidden pb-4 border-t border-border"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex flex-col gap-3 pt-4">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-base font-semibold transition-colors px-2 py-2",
                    isScrolled ? "text-foreground/80 hover:text-primary" : "text-white hover:text-white/80"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}

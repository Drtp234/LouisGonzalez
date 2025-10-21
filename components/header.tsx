"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-serif font-bold tracking-tight hover:opacity-70 transition-opacity"
          >
            Tu Nombre
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <button
              onClick={() => scrollToSection("trabajo")}
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
            >
              Trabajo
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("video")}
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
            >
              Video
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("clientes")}
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
            >
              Clientes
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
            </button>
            <Link
              href="https://behance.net/tunombre"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
            >
              Behance
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-6">
              <button
                onClick={() => scrollToSection("trabajo")}
                className="text-base font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Trabajo
              </button>
              <button
                onClick={() => scrollToSection("video")}
                className="text-base font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Video
              </button>
              <button
                onClick={() => scrollToSection("clientes")}
                className="text-base font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Clientes
              </button>
              <Link
                href="https://behance.net/tunombre"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-sans tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              >
                Behance
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

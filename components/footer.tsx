import Link from "next/link"
import { Mail, Linkedin, Instagram, Bean as Behance } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 mb-16">
          <div className="space-y-6">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight">
              Trabajemos <span className="italic">juntos</span>
            </h3>
            <p className="text-muted-foreground text-lg font-body text-pretty leading-relaxed max-w-md">
              ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad.
            </p>
            <Link
              href="mailto:tu@email.com"
              className="inline-flex items-center gap-3 text-base font-sans hover:gap-4 transition-all duration-300 border-b-2 border-foreground pb-1 mt-4"
            >
              <Mail className="h-5 w-5" />
              <span className="tracking-wide">tu@email.com</span>
            </Link>
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-sans">Sígueme</p>
              <div className="flex gap-6">
                <Link
                  href="https://behance.net/tunombre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110"
                >
                  <Behance className="h-6 w-6" />
                  <span className="sr-only">Behance</span>
                </Link>
                <Link
                  href="https://instagram.com/tunombre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-6 w-6" />
                  <span className="sr-only">Instagram</span>
                </Link>
                <Link
                  href="https://linkedin.com/in/tunombre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-6 w-6" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
            </div>

            <div className="mt-12 md:mt-0 text-sm text-muted-foreground font-body">
              <p>© {new Date().getFullYear()} Tu Nombre. Todos los derechos reservados.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-center text-xs text-muted-foreground font-body tracking-wide">
            Diseñado y desarrollado con atención al detalle
          </p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { ArrowRight } from "lucide-react"

export function Hero() {
  const scrollToWork = () => {
    const element = document.getElementById("trabajo")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Elemento decorativo de fondo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 animate-fade-in" />

      <div className="container mx-auto max-w-6xl">
        <div className="space-y-8 sm:space-y-12">
          <div className="space-y-6 opacity-0 animate-fade-in-up">
            <p className="text-sm sm:text-base tracking-[0.3em] uppercase text-muted-foreground font-sans">
              Portafolio 2024
            </p>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold tracking-tight text-balance leading-[0.95]">
              Diseñador
              <br />
              <span className="italic">Gráfico</span>
            </h1>
          </div>

          <div className="opacity-0 animate-fade-in-up delay-200">
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl text-pretty leading-relaxed font-body">
              Creando experiencias visuales que comunican, inspiran y transforman marcas en historias memorables.
            </p>
          </div>

          <div className="opacity-0 animate-fade-in-up delay-300">
            <button
              onClick={scrollToWork}
              className="group inline-flex items-center gap-3 text-base font-medium hover:gap-4 transition-all duration-300 border-b-2 border-foreground pb-1"
            >
              <span className="font-sans tracking-wide">Ver mi trabajo</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

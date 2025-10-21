"use client"

import Image from "next/image"
import { useState } from "react"

const allProjects = [
  {
    id: 4,
    title: "Diseño de Packaging",
    category: "Packaging",
    image: "/product-packaging-design.png",
  },
  {
    id: 5,
    title: "Identidad Corporativa",
    category: "Branding",
    image: "/corporate-identity-design.jpg",
  },
  {
    id: 6,
    title: "Diseño Web UI/UX",
    category: "Digital",
    image: "/website-ui-ux-design.jpg",
  },
  {
    id: 7,
    title: "Ilustración Digital",
    category: "Ilustración",
    image: "/digital-illustration-artwork.png",
  },
  {
    id: 8,
    title: "Motion Graphics",
    category: "Animación",
    image: "/motion-graphics-design.jpg",
  },
  {
    id: 9,
    title: "Diseño de Poster",
    category: "Print",
    image: "/poster-design-typography.jpg",
  },
]

export function AllProjects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 sm:mb-24 space-y-4">
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground font-sans">
            Galería completa
          </p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-balance leading-tight">
            Más <span className="italic">Proyectos</span>
          </h2>
          <p className="text-muted-foreground text-lg sm:text-xl font-body max-w-2xl">Explora el resto de mi trabajo</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {allProjects.map((project, index) => (
            <div
              key={project.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
              </div>
              <div className="mt-5 space-y-2">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans">{project.category}</p>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}

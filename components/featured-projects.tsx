"use client"

import Image from "next/image"
import { useState } from "react"

const featuredProjects = [
  {
    id: 1,
    title: "Proyecto Destacado 1",
    description: "Branding e identidad visual",
    category: "Branding",
    image: "/modern-branding-design-mockup.jpg",
  },
  {
    id: 2,
    title: "Proyecto Destacado 2",
    description: "Diseño editorial y tipografía",
    category: "Editorial",
    image: "/editorial-design-magazine-layout.jpg",
  },
  {
    id: 3,
    title: "Proyecto Destacado 3",
    description: "Campaña publicitaria digital",
    category: "Publicidad",
    image: "/digital-advertising-campaign-design.jpg",
  },
]

export function FeaturedProjects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="trabajo" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      {/* Separador visual superior */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 sm:mb-24 space-y-4">
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground font-sans">Selección</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-balance leading-tight">
            Proyectos <span className="italic">Destacados</span>
          </h2>
          <p className="text-muted-foreground text-lg sm:text-xl font-body max-w-2xl">
            Una selección de mis mejores trabajos
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* First featured project - takes full width on large screens */}
          <div
            className="lg:col-span-2 group cursor-pointer"
            onMouseEnter={() => setHoveredId(featuredProjects[0].id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-muted">
              <Image
                src={featuredProjects[0].image || "/placeholder.svg"}
                alt={featuredProjects[0].title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500`}
              />
            </div>
            <div className="mt-6 sm:mt-8 space-y-3">
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans">
                {featuredProjects[0].category}
              </p>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold">{featuredProjects[0].title}</h3>
              <p className="text-muted-foreground text-lg font-body">{featuredProjects[0].description}</p>
            </div>
          </div>

          {/* Second and third projects - side by side on large screens */}
          {featuredProjects.slice(1).map((project, index) => (
            <div
              key={project.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500`}
                />
              </div>
              <div className="mt-6 sm:mt-8 space-y-3">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans">{project.category}</p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold">{project.title}</h3>
                <p className="text-muted-foreground font-body">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Separador visual inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}

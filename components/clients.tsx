"use client"

import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { useState } from "react"

const clients = [
  {
    id: 1,
    name: "Cliente 1",
    logo: "/abstract-logo-1.png",
  },
  {
    id: 2,
    name: "Cliente 2",
    logo: "/abstract-logo-geometric.png",
  },
  {
    id: 3,
    name: "Cliente 3",
    logo: "/abstract-logo-design-3.png",
  },
  {
    id: 4,
    name: "Cliente 4",
    logo: "/abstract-logo-4.png",
  },
  {
    id: 5,
    name: "Cliente 5",
    logo: "/abstract-logo-5.png",
  },
  {
    id: 6,
    name: "Cliente 6",
    logo: "/company-logo-6.png",
  },
]

export function Clients() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="clientes" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 sm:mb-24 space-y-4">
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground font-sans">
            Colaboraciones
          </p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-balance leading-tight">
            <span className="italic">Clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg sm:text-xl font-body max-w-2xl">
            Empresas con las que he trabajado
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-12 mb-20">
          {clients.map((client, index) => (
            <div
              key={client.id}
              className="flex items-center justify-center p-6 rounded-sm hover:bg-muted/50 transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredId(client.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fadeIn 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div
                className={`relative w-full h-16 transition-all duration-500 ${
                  hoveredId === client.id ? "grayscale-0 opacity-100 scale-110" : "grayscale opacity-60"
                }`}
              >
                <Image src={client.logo || "/placeholder.svg"} alt={client.name} fill className="object-contain" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center space-y-6">
          <div className="w-12 h-px bg-border mx-auto" />
          <Link
            href="https://behance.net/tunombre"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-lg font-sans hover:gap-4 transition-all duration-300 border-b-2 border-foreground pb-1"
          >
            <span className="tracking-wide">Ver más en Behance</span>
            <ExternalLink className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  )
}

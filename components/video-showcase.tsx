"use client"

import { Play } from "lucide-react"

export function VideoShowcase() {
  return (
    <section id="video" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 sm:mb-20 space-y-4">
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground font-sans">En movimiento</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-balance leading-tight">
            Video <span className="italic">Showcase</span>
          </h2>
          <p className="text-muted-foreground text-lg sm:text-xl font-body max-w-2xl">Mi trabajo cobra vida</p>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-sm bg-muted group cursor-pointer">
          {/* Placeholder for video - replace with your actual video */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
            <div className="text-center space-y-6 z-10">
              <div className="w-20 h-20 mx-auto rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-foreground ml-1" fill="currentColor" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-sans tracking-wide text-muted-foreground">Agrega tu video aquí</p>
                <p className="text-xs text-muted-foreground/70 font-body">(YouTube, Vimeo, o archivo local)</p>
              </div>
            </div>
          </div>
          {/* 
          Uncomment and replace with your video URL:
          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Video Showcase"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
          */}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground font-body">
          <span>Reel de diseño 2024</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
          <span>2:30 min</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}

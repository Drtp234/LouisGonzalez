import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedProjects } from "@/components/featured-projects"
import { AllProjects } from "@/components/all-projects"
import { VideoShowcase } from "@/components/video-showcase"
import { Clients } from "@/components/clients"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <AllProjects />
        <VideoShowcase />
        <Clients />
      </main>
      <Footer />
    </div>
  )
}

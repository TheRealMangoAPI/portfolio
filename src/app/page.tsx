import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'
import { PageBackground } from '@/components/page-background'
import { AboutSection } from '@/components/sections/about-section'
import { ContactSection } from '@/components/sections/contact-section'
import { HeroSection } from '@/components/sections/hero-section'
import { ProjectsSection } from '@/components/sections/projects-section'

export default function Page() {
  return (
    <div className="min-h-screen w-full relative bg-black">
      <PageBackground />
      <Navigation />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

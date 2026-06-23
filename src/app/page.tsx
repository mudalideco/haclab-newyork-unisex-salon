import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { PromiseSection } from '@/components/sections/PromiseSection'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { GuaranteeSection } from '@/components/sections/GuaranteeSection'
import { TeamSection } from '@/components/sections/TeamSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { LocationSection } from '@/components/sections/LocationSection'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Footer } from '@/components/sections/Footer'
import { SmoothScrollProvider } from '@/components/primitives/SmoothScrollProvider'
import { CursorFollower } from '@/components/primitives/CursorFollower'

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CursorFollower />
      <Header />
      <main className="flex flex-col">
        <Hero />
        <PromiseSection />
        <ServicesGrid />
        <ProcessSection />
        <GallerySection />
        <GuaranteeSection />
        <TeamSection />
        <TestimonialsSection />
        <LocationSection />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
'use client'

import { MagneticButton } from '@/components/primitives/MagneticButton'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const WHATSAPP_URL = 'https://wa.me/256775599603'

export function FinalCTA() {
  return (
    <section className="py-24 bg-primary/10">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-6 text-foreground">
          <SplitReveal type="words" stagger={0.06}>
            Ready for Your Transformation?
          </SplitReveal>
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Book your appointment today and discover why we&lsquo;re Kampala&lsquo;s preferred unisex salon.
        </p>
        <MagneticButton>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-background font-semibold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Book Your Appointment
          </a>
        </MagneticButton>
      </div>
    </section>
  )
}
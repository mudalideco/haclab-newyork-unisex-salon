'use client'

import Image from 'next/image'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'

const WHATSAPP_URL = 'https://wa.me/256775599603'

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <ParallaxLayer depth={0.2} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop"
          alt="Professional stylist cutting hair in modern salon"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </ParallaxLayer>
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground font-playfair">
            <SplitReveal type="words" stagger={0.08} duration={1.0}>
              Where New York Style Meets Kampala Beauty
            </SplitReveal>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            <SplitReveal type="words" stagger={0.02} duration={0.8} delay={0.5}>
              Premium unisex hair services that transform your look and boost your confidence.
            </SplitReveal>
          </p>
          
          <MagneticButton>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-background font-semibold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
            >
              Book Your Transformation
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
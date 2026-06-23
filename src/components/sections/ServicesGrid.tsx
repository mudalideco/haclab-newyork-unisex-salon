'use client'

import { Scissors, Palette, Crown } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'

const WHATSAPP_URL = 'https://wa.me/256775599603'

const services = [
  {
    icon: Scissors,
    title: 'Precision Haircut',
    price: 'UGX 75,000',
    description: 'Sharp lines, perfect shape. Every cut tailored to your face shape and lifestyle.',
  },
  {
    icon: Palette,
    title: 'Color Magic',
    price: 'UGX 150,000',
    description: 'From subtle highlights to bold transformations. Premium products for lasting vibrance.',
  },
  {
    icon: Crown,
    title: 'Bridal Styling',
    price: 'UGX 250,000',
    description: 'Your special day deserves perfection. Trial session and consultation included.',
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            Signature Services
          </SplitReveal>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-surface rounded-2xl p-8 text-center space-y-4 hover:bg-surface/80 transition-all">
              <service.icon className="w-12 h-12 mx-auto text-primary" />
              <h3 className="text-2xl font-bold text-foreground font-playfair">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
              <p className="text-xl font-semibold text-accent">{service.price}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <MagneticButton>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-primary text-background font-semibold rounded-full"
            >
              Book Now
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
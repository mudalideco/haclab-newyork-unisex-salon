'use client'

import Image from 'next/image'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const stylists = [
  {
    name: 'Sarah Mukasa',
    specialty: 'Color Specialist',
    experience: 8,
    image: 'https://images.unsplash.com/photo-1544005311-9fcc3998b5c6?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'James Okello',
    specialty: 'Precision Cuts',
    experience: 6,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Amara Nalwanga',
    specialty: 'Bridal Styling',
    experience: 10,
    image: 'https://images.unsplash.com/photo-1487412703460-226700baf726?q=80&w=400&auto=format&fit=crop',
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-surface">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            Meet Our Experts
          </SplitReveal>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {stylists.map((stylist) => (
            <div key={stylist.name} className="text-center space-y-4">
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden ring-4 ring-primary/20">
                <Image
                  src={stylist.image}
                  alt={stylist.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground font-playfair">{stylist.name}</h3>
              <p className="text-primary">{stylist.specialty}</p>
              <p className="text-muted-foreground">{stylist.experience} years experience</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
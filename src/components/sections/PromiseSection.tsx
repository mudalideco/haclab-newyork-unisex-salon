'use client'

import Image from 'next/image'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function PromiseSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold font-playfair text-foreground">
              <SplitReveal type="words" stagger={0.04}>
                The NY Promise
              </SplitReveal>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bad hair days are over. At Newyork Unisex Salon, we don&lsquo;t just cut hair — we sculpt confidence. Our expert stylists combine international techniques with local understanding to give you a look that&lsquo;s uniquely you.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From precision cuts to vibrant color transformations, every service is crafted to enhance your natural beauty and leave you feeling unstoppable.
            </p>
          </div>
          
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1200&auto=format&fit=crop"
              alt="Before and after hair transformation"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
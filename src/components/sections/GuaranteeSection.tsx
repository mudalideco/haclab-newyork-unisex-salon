'use client'

import { ShieldCheck, Smile, RefreshCw } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function GuaranteeSection() {
  return (
    <section className="py-16 bg-primary/10">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-8 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            100% Satisfaction Guarantee
          </SplitReveal>
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          If you&lsquo;re not thrilled with your look, we&lsquo;ll fix it. Your next service is on us if you&lsquo;re not completely satisfied.
        </p>
        <div className="flex justify-center space-x-8">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <Smile className="w-8 h-8 text-primary" />
          <RefreshCw className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
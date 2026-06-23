'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import CountUp from 'react-countup'

const steps = [
  { number: 1, title: 'Consultation', time: '10 min', description: 'We listen to your vision and assess your hair needs' },
  { number: 2, title: 'Preparation', time: '10 min', description: 'Professional wash and sectioning for precision work' },
  { number: 3, title: 'Transformation', time: 'Varied', description: 'Expert cutting, coloring, or styling by our specialists' },
  { number: 4, title: 'Finishing', time: '10 min', description: 'Final touches and styling for your perfect look' },
]

export function ProcessSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            The Process
          </SplitReveal>
        </h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-background">
                <CountUp end={step.number} duration={1} />
              </div>
              <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
              <p className="text-sm text-accent font-medium">{step.time}</p>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
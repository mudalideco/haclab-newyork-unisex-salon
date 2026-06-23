'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: "Best haircut I've ever had! The attention to detail is incredible.",
    author: 'Grace T.',
    rating: 5,
  },
  {
    quote: 'My bridal styling was perfection. Thank you for making me glow on my special day!',
    author: 'Nakato M.',
    rating: 5,
  },
  {
    quote: 'Finally a salon that listens. My color turned out exactly how I imagined.',
    author: 'David S.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            Client Stories
          </SplitReveal>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-surface rounded-2xl p-8 space-y-4">
              <div className="flex space-x-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg italic text-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
              <p className="text-primary font-semibold">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
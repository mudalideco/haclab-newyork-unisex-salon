'use client'

import Image from 'next/image'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const galleryImages = [
  'https://images.unsplash.com/photo-1521590832167-7bfcbaa63789?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522365721-1ccf8a0e8a61?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552646310-7c6d5c2eae4d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1605497788045-d7f7b3c6c447?q=80&w=800&auto=format&fit=crop',
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            Our Work Gallery
          </SplitReveal>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((src, index) => (
            <div key={index} className="relative aspect-square rounded-lg overflow-hidden hover:scale-105 transition-transform">
              <Image
                src={src}
                alt={`Salon work sample ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Clock, MapPin, Phone } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/256775599603'

export function LocationSection() {
  return (
    <section id="contact" className="py-24 bg-surface">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair text-center mb-16 text-foreground">
          <SplitReveal type="words" stagger={0.04}>
            Visit Our Salon
          </SplitReveal>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-primary mt-1" />
              <div>
                <h3 className="font-bold text-foreground">Location</h3>
                <p className="text-muted-foreground">Kampala, Uganda<br/>Near Centenary Park</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-primary mt-1" />
              <div>
                <h3 className="font-bold text-foreground">Hours</h3>
                <p className="text-muted-foreground">Mon-Fri: 9AM - 7PM<br/>Sat-Sun: 9AM - 6PM</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-primary mt-1" />
              <div>
                <h3 className="font-bold text-foreground">Contact</h3>
                <p className="text-muted-foreground">+256 775 599 603</p>
              </div>
            </div>
            
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-primary text-background font-semibold rounded-full hover:bg-primary/90 transition-colors">
              Message Us on WhatsApp
            </a>
          </div>
          
          <div className="h-96 rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
            <p className="text-muted-foreground">Interactive Map<br/>Kampala, Uganda</p>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import Link from 'next/link'
import { Phone, MessageCircle } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/256775599603'

export function Footer() {
  return (
    <footer className="bg-background border-t border-muted/20 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary font-playfair mb-4">NY Salon</h3>
            <p className="text-muted-foreground">Premium unisex hair and beauty services in Kampala.</p>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#services" className="hover:text-primary transition-colors">Haircuts</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Color</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Styling</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Bridal</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Mon-Fri: 9AM - 7PM</li>
              <li>Sat-Sun: 9AM - 6PM</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors" aria-label="WhatsApp">
                <Phone className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/newyork.unisexsalon" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-muted/20 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  return (
    <header className="fixed top-0 z-40 w-full border-b border-muted/20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold text-primary font-playfair">
          NY
        </Link>
        
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="#services" className="text-foreground hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="#gallery" className="text-foreground hover:text-primary transition-colors">
            Gallery
          </Link>
          <Link href="#team" className="text-foreground hover:text-primary transition-colors">
            Our Stylists
          </Link>
          <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>
        
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-muted/20">
          <nav className="flex flex-col p-4 space-y-4">
            <Link href="#services" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              Services
            </Link>
            <Link href="#gallery" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              Gallery
            </Link>
            <Link href="#team" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              Our Stylists
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
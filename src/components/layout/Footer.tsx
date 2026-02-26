"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Scissors, Instagram, Twitter, Facebook } from "lucide-react"

export function Footer() {
  const [year, setYear] = useState<string>("")

  useEffect(() => {
    setYear(new Date().getFullYear().toString())
  }, [])

  return (
    <footer className="bg-card border-t py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="bg-primary p-1 rounded text-primary-foreground">
              <Scissors size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight">GroomGlow</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Premium unisex grooming and beauty services delivered to your doorstep. Luxury redefined for the modern individual.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/services" className="hover:text-primary">Hair Styling</Link></li>
            <li><Link href="/services" className="hover:text-primary">Facials & Spa</Link></li>
            <li><Link href="/services" className="hover:text-primary">Bridal Packages</Link></li>
            <li><Link href="/services" className="hover:text-primary">Men's Grooming</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
        {year && <span>&copy; {year} GroomGlow. All rights reserved.</span>}
        {!year && <span>&copy; GroomGlow. All rights reserved.</span>}
      </div>
    </footer>
  )
}
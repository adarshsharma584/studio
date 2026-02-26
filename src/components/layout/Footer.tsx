"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Instagram, Twitter, Facebook, Sparkles } from "lucide-react"

export function Footer() {
  const [year, setYear] = useState<string>("")

  useEffect(() => {
    setYear(new Date().getFullYear().toString())
  }, [])

  return (
    <footer className="bg-card/50 border-t border-border/40 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <span className="font-bold text-2xl tracking-tight text-foreground">GroomGlow</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Premium luxury grooming experiences delivered at our elite salon locations. Modern trends, timeless service.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-secondary rounded-full text-muted-foreground hover:text-primary transition-colors"><Instagram size={18} /></a>
            <a href="#" className="p-2 bg-secondary rounded-full text-muted-foreground hover:text-primary transition-colors"><Twitter size={18} /></a>
            <a href="#" className="p-2 bg-secondary rounded-full text-muted-foreground hover:text-primary transition-colors"><Facebook size={18} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-foreground">Services</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link href="/services" className="hover:text-primary transition-colors">Hair Artistry</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Skin Therapies</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Bridal Lounges</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Executive Grooming</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-foreground">Quick Links</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link href="/salons" className="hover:text-primary transition-colors">Find a Salon</Link></li>
            <li><Link href="/assistant" className="hover:text-primary transition-colors">Style Assistant</Link></li>
            <li><Link href="/bookings" className="hover:text-primary transition-colors">My Appointments</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-foreground">Connect</h4>
          <p className="text-sm text-muted-foreground mb-4">Subscribe for trends and exclusive offers.</p>
          <div className="flex gap-2">
             <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary cursor-pointer hover:bg-primary/30 transition-all">
                <Sparkles size={16} />
             </div>
             <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 cursor-pointer hover:bg-blue-500/30 transition-all">
                <Facebook size={16} fill="currentColor" />
             </div>
             <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 cursor-pointer hover:bg-red-500/30 transition-all">
                <Instagram size={16} />
             </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
        {year ? <span>&copy; {year} GroomGlow. All rights reserved.</span> : <span>&copy; GroomGlow.</span>}
      </div>
    </footer>
  )
}

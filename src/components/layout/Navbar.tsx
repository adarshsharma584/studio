"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Calendar, Menu, X, Sparkles, User } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/salons", label: "Salons" },
    { href: "/services", label: "Services" },
    { href: "/assistant", label: "AI Style" },
  ]

  return (
    <nav className="w-full bg-transparent">
      <div className="container mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center transform rotate-45 group-hover:rotate-0 transition-transform duration-300">
             <div className="-rotate-45 group-hover:rotate-0 transition-transform">
                <Sparkles size={20} fill="currentColor" />
             </div>
          </div>
          <span className="font-headline font-bold text-2xl tracking-tight text-foreground">
            GroomGlow
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-base font-semibold transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth / Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-black/5 transition-colors">
            <X size={24} className="rotate-45" /> {/* Plus icon approximation */}
          </button>
          <Link href="/profile">
            <Button className="rounded-full px-8 h-14 bg-white border border-border text-foreground hover:bg-black hover:text-white transition-all font-bold text-lg shadow-sm">
              Profiles
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="lg:hidden border-t bg-white animate-in slide-in-from-top duration-300 absolute w-full left-0 z-50">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-xl font-bold flex items-center gap-4 p-4 rounded-2xl",
                  pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/profile" onClick={() => setIsOpen(false)}>
              <Button className="w-full h-14 rounded-full text-xl font-bold">Profile</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

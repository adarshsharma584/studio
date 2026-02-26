"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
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
    { href: "/assistant", label: "Style AI" },
  ]

  return (
    <nav className="w-full bg-background z-50 sticky top-0 border-b border-border/40 backdrop-blur-md">
      <div className="container mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-headline font-bold text-2xl tracking-tight text-foreground">
            GroomGlow
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/services">
            <Button className="rounded-lg px-6 h-10 bg-primary text-white hover:bg-primary/90 transition-all font-bold text-sm">
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t animate-in fade-in slide-in-from-top-4 duration-300 absolute w-full left-0 z-50">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-bold p-4 rounded-xl",
                  pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/services" onClick={() => setIsOpen(false)}>
              <Button className="w-full h-12 rounded-xl text-lg font-bold bg-primary text-white">Book Now</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

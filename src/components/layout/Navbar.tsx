
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Scissors, User, MapPin, Calendar, Menu, X, Sparkles, Building2 } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  
  // Mock auth state
  const isLoggedIn = true 

  const navLinks = [
    { href: "/salons", label: "Salons", icon: Building2 },
    { href: "/assistant", label: "AI Style", icon: Sparkles },
    { href: "/bookings", label: "My Bookings", icon: Calendar },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg text-primary-foreground group-hover:scale-110 transition-transform">
            <Scissors size={20} />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">
            Groom<span className="text-primary">Glow</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1.5",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <link.icon size={16} />
              {link.label}
            </Link>
          ))}
          {!isLoggedIn ? (
            <div className="flex gap-2">
              <Link href="/login">
                <Button size="sm" variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Join Now</Button>
              </Link>
            </div>
          ) : (
             <div className="flex items-center gap-3">
               <Link href="/booking/track/123">
                <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
                  <MapPin size={16} />
                  Navigate
                </Button>
              </Link>
              <Link href="/profile">
                <Button size="icon" variant="ghost" className="rounded-full">
                  <User size={20} />
                </Button>
              </Link>
             </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-background animate-in slide-in-from-top duration-200">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-base font-medium transition-colors flex items-center gap-3 p-2 rounded-md",
                  pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground"
                )}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
            {!isLoggedIn ? (
              <Link href="/register" onClick={() => setIsOpen(false)}>
                <Button className="w-full mt-2">Get Started</Button>
              </Link>
            ) : (
              <Link href="/profile" onClick={() => setIsOpen(false)}>
                <Button variant="outline" className="w-full">Profile</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

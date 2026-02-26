"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Scissors, Star, Clock, ShieldCheck, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero")
  const haircutImg = PlaceHolderImages.find(img => img.id === "service-haircut")
  const facialImg = PlaceHolderImages.find(img => img.id === "service-facial")
  const massageImg = PlaceHolderImages.find(img => img.id === "service-massage")

  const categories = [
    { id: "hair", name: "Haircut & Styling", img: haircutImg, icon: Scissors },
    { id: "skin", name: "Skincare & Facials", img: facialImg, icon: Star },
    { id: "spa", name: "Massage & Spa", img: massageImg, icon: Clock },
  ]

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImg?.imageUrl && (
            <Image 
              src={heroImg.imageUrl} 
              alt={heroImg.description || "Premium Grooming"} 
              fill 
              className="object-cover opacity-30 scale-105"
              priority
              data-ai-hint={heroImg.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-6">
              REDEFINING LUXURY AT HOME
            </span>
            <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 tracking-tight">
              Unisex Grooming <br />
              <span className="text-primary italic">At Your Doorstep</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Professional beauticians and grooming experts ready to transform your look in the comfort of your home.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full font-semibold shadow-xl shadow-primary/20 bg-accent hover:bg-accent/90">
                  Book a Service
                </Button>
              </Link>
              <Link href="/assistant">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full font-semibold border-primary text-primary hover:bg-primary/10 gap-2">
                  <Sparkles size={20} />
                  AI Recommendations
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold font-headline mb-2">Popular Categories</h2>
            <p className="text-muted-foreground">Expert services tailored just for you</p>
          </div>
          <Link href="/services" className="text-primary hover:underline flex items-center gap-1 font-medium">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/services?category=${cat.id}`}>
                <Card className="group overflow-hidden cursor-pointer border-none bg-card hover:bg-card/80 transition-all shadow-lg hover:shadow-primary/5">
                  <div className="relative h-64 w-full">
                    {cat.img?.imageUrl && (
                      <Image 
                        src={cat.img.imageUrl} 
                        alt={cat.name} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500" 
                        data-ai-hint={cat.img.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                      <div className="p-3 rounded-full bg-primary text-white shadow-lg">
                        <cat.icon size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-white drop-shadow-md">{cat.name}</h3>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-headline mb-4">The GroomGlow Experience</h2>
            <p className="text-muted-foreground">We bring the salon to you with zero compromises on quality, hygiene, or style.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Vetted Professionals</h3>
              <p className="text-muted-foreground text-sm">Every expert undergoes rigorous background checks and quality training.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Products</h3>
              <p className="text-muted-foreground text-sm">We only use top-tier, certified beauty and grooming products for every session.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Flexible Scheduling</h3>
              <p className="text-muted-foreground text-sm">Book as early as 2 hours in advance or schedule for future dates.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Star, CheckCircle2, Apple, PlayCircle, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-v2")
  
  const services = [
    { 
      id: "1", 
      title: "Haircut", 
      duration: "45 min", 
      rating: "4.9", 
      img: PlaceHolderImages.find(img => img.id === "service-haircut")
    },
    { 
      id: "2", 
      title: "Beard Trim", 
      duration: "25 min", 
      rating: "4.9", 
      img: PlaceHolderImages.find(img => img.id === "service-beard")
    },
    { 
      id: "3", 
      title: "Facial", 
      duration: "30 min", 
      rating: "4.9", 
      img: PlaceHolderImages.find(img => img.id === "service-facial")
    },
    { 
      id: "4", 
      title: "Head Massage", 
      duration: "35 min", 
      rating: "4.9", 
      img: PlaceHolderImages.find(img => img.id === "service-massage")
    },
    { 
      id: "5", 
      title: "Manicure", 
      duration: "40 min", 
      rating: "4.9", 
      img: PlaceHolderImages.find(img => img.id === "service-manicure")
    },
  ]

  const testimonials = [
    {
      name: "Marcus Aurelius",
      text: "Expert stylists for haircut, beard styling, facial, massage and more. Book in minutes with professionals.",
      avatar: PlaceHolderImages.find(img => img.id === "user-avatar-1")
    },
    {
      name: "Julian Caesar",
      text: "The service here is impeccable. Best grooming experience I've had in years. Highly recommended!",
      avatar: PlaceHolderImages.find(img => img.id === "user-avatar-2")
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Container to match mockup layout */}
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Hero Section */}
        <section className="relative mt-8 rounded-[2rem] overflow-hidden bg-secondary shadow-2xl min-h-[500px] flex items-center">
          {heroImg?.imageUrl && (
            <Image 
              src={heroImg.imageUrl} 
              alt="Luxury Salon" 
              fill 
              className="object-cover opacity-60"
              priority
              data-ai-hint={heroImg.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          
          <div className="relative z-10 px-8 lg:px-20 py-16 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold font-headline leading-tight mb-6">
                Premium Grooming & Beauty Services at Your Doorstep
              </h1>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg">
                Expert stylists for haircut, beard trim, facial, massage & more - book in minutes with certified professionals.
              </p>
              <Link href="/services">
                <Button size="lg" className="h-14 px-10 text-base rounded-xl font-bold bg-primary hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                  Book Now
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Link href={`/services/${service.id}`}>
                  <Card className="bg-card border-none rounded-2xl overflow-hidden group hover:bg-secondary transition-all cursor-pointer">
                    <div className="relative aspect-[4/5]">
                      {service.img?.imageUrl && (
                        <Image 
                          src={service.img.imageUrl} 
                          alt={service.title} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          data-ai-hint={service.img.imageHint}
                        />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-lg font-bold mb-1">{service.title}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{service.duration} | Duration</p>
                      <div className="flex items-center gap-1">
                        <div className="flex text-accent">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-xs font-bold">{service.rating}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Verified Pros", desc: "Top stylists & barbers - carefully vetted professional delivery.", items: ["Certified Experts", "Vetted Pros"] },
            { title: "Secure Booking", desc: "Simple and transparent booking for all services.", items: ["Easy Booking", "Cancel Anytime"] },
            { title: "Hassle-Free", desc: "No wait times, we come to you or book your slot instantly.", items: ["Instant slots", "Quality service"] }
          ].map((feature, i) => (
            <Card key={i} className="bg-card border-none rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                   <CheckCircle2 className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {feature.desc}
                  </p>
                  <div className="space-y-2">
                    {feature.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="text-primary/60" size={14} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </section>

        {/* Testimonials */}
        <section className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-headline">Testimonial</h2>
            <div className="flex gap-2">
              <Button size="icon" variant="secondary" className="rounded-full w-10 h-10"><ChevronRight className="rotate-180" size={18} /></Button>
              <Button size="icon" variant="secondary" className="rounded-full w-10 h-10"><ChevronRight size={18} /></Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="bg-card border-none rounded-2xl p-6 relative">
                <p className="text-muted-foreground mb-6 italic">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 relative">
                      {t.avatar?.imageUrl && (
                        <Image src={t.avatar.imageUrl} alt={t.name} fill className="object-cover" />
                      )}
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">{t.name}</h5>
                      <p className="text-xs text-muted-foreground">Verified Client</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-black/80 transition-all">
                      <Apple size={16} />
                      <div className="text-[8px] leading-tight">
                        Download on<br/><span className="text-[10px] font-bold">App Store</span>
                      </div>
                    </div>
                    <div className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-black/80 transition-all">
                      <PlayCircle size={16} />
                      <div className="text-[8px] leading-tight">
                        Get it on<br/><span className="text-[10px] font-bold">Google Play</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}

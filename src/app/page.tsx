"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Star, Play, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-group")
  
  const services = [
    { 
      id: "hair", 
      title: "Haircut", 
      desc: "By Experts", 
      rating: "4.8", 
      reviews: "400", 
      price: "$25.00", 
      img: PlaceHolderImages.find(img => img.id === "service-haircut")
    },
    { 
      id: "beard", 
      title: "Beard Trim", 
      desc: "By Pro", 
      rating: "4.9", 
      reviews: "100", 
      price: "$20.00", 
      img: PlaceHolderImages.find(img => img.id === "service-beard")
    },
    { 
      id: "massage", 
      title: "Massage", 
      desc: "By Spa", 
      rating: "4.7", 
      reviews: "90", 
      price: "$30.00", 
      img: PlaceHolderImages.find(img => img.id === "service-massage")
    },
    { 
      id: "facial", 
      title: "Facial", 
      desc: "By Skincare", 
      rating: "4.9", 
      reviews: "200", 
      price: "$35.00", 
      img: PlaceHolderImages.find(img => img.id === "service-facial")
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="container mx-auto px-6 lg:px-12 pt-12 pb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* Left Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <h1 className="text-6xl lg:text-8xl font-bold font-headline leading-[1.1] mb-8 tracking-tight">
              Premium grooming <br />
              & beauty services <br />
              at our salons
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-lg leading-relaxed">
              Expert stylists for haircut, beard styling, facial, massage - 
              book in minutes with certified professionals in our salons.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/salons">
                <Button size="lg" className="h-16 px-10 text-lg rounded-full font-semibold bg-[#1B4332] text-white hover:bg-[#1B4332]/90 shadow-xl">
                  Explore Salons
                </Button>
              </Link>
              <button className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Play size={18} fill="currentColor" />
                </div>
                <span className="font-semibold">Watch Film</span>
              </button>
            </div>
          </motion.div>

          {/* Right Image content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[600px] lg:h-[800px] w-full"
          >
            {heroImg?.imageUrl && (
              <Image 
                src={heroImg.imageUrl} 
                alt="Professional Stylists" 
                fill 
                className="object-contain object-right"
                priority
                data-ai-hint={heroImg.imageHint}
              />
            )}
          </motion.div>
        </div>

        {/* Floating Cards Section */}
        <div className="mt-[-100px] relative z-20 overflow-x-auto pb-12 scrollbar-hide">
          <div className="flex gap-6 min-w-max px-4">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="w-[280px] bg-white border-none shadow-2xl rounded-[2rem] p-6 hover:translate-y-[-10px] transition-transform duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold font-headline">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.desc}</p>
                    </div>
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20">
                      {service.img?.imageUrl && (
                        <Image 
                          src={service.img.imageUrl} 
                          alt={service.title} 
                          fill 
                          className="object-cover"
                          data-ai-hint={service.img.imageHint}
                        />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm font-bold mb-4">
                    <span>{service.rating}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-muted-foreground font-normal">({service.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <span className="text-xl font-bold">{service.price}</span>
                    <Link href={`/services/${service.id}`}>
                      <Button size="sm" variant="outline" className="rounded-full h-10 px-6 border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-all">
                        Book
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* View More Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="w-[280px] bg-white border-none shadow-2xl rounded-[2rem] p-8 flex flex-col justify-center text-center group cursor-pointer h-full">
                <h3 className="text-2xl font-bold font-headline mb-4">More Services</h3>
                <p className="text-muted-foreground text-sm mb-8">
                  Check out our full range of salon treatments.
                </p>
                <Link href="/services">
                  <Button className="w-full h-14 rounded-full bg-[#1B4332] text-white hover:bg-[#1B4332]/90 font-bold group">
                    View All <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
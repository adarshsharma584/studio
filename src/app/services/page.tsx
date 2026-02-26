"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const haircutImg = PlaceHolderImages.find(img => img.id === "service-haircut")
  const facialImg = PlaceHolderImages.find(img => img.id === "service-facial")
  const massageImg = PlaceHolderImages.find(img => img.id === "service-massage")
  const bridalImg = PlaceHolderImages.find(img => img.id === "service-bridal")
  const beardImg = PlaceHolderImages.find(img => img.id === "service-beard")
  const scrubImg = PlaceHolderImages.find(img => img.id === "service-scrub")

  const SERVICES = [
    {
      id: "1",
      name: "Classic Men's Haircut",
      category: "hair",
      price: 35,
      rating: 4.8,
      duration: "45 min",
      image: haircutImg?.imageUrl || "",
      imageHint: haircutImg?.imageHint || "haircut",
      description: "Precision cut tailored to your face shape and hair type."
    },
    {
      id: "2",
      name: "Luxury HydraFacial",
      category: "skin",
      price: 85,
      rating: 4.9,
      duration: "60 min",
      image: facialImg?.imageUrl || "",
      imageHint: facialImg?.imageHint || "facial",
      description: "Multi-step treatment that cleanses, exfoliates, and hydrates."
    },
    {
      id: "3",
      name: "Deep Tissue Massage",
      category: "spa",
      price: 70,
      rating: 4.7,
      duration: "90 min",
      image: massageImg?.imageUrl || "",
      imageHint: massageImg?.imageHint || "massage",
      description: "Focused pressure to release chronic muscle tension."
    },
    {
      id: "4",
      name: "Bridal Makeup Ritual",
      category: "makeup",
      price: 150,
      rating: 5.0,
      duration: "120 min",
      image: bridalImg?.imageUrl || "",
      imageHint: bridalImg?.imageHint || "makeup",
      description: "Complete elegant transformation for your special day."
    },
    {
      id: "5",
      name: "Beard Grooming & Styling",
      category: "hair",
      price: 25,
      rating: 4.6,
      duration: "30 min",
      image: beardImg?.imageUrl || "",
      imageHint: beardImg?.imageHint || "beard",
      description: "Full beard shape up with hot towel finish."
    },
    {
      id: "6",
      name: "Detox Body Scrub",
      category: "skin",
      price: 60,
      rating: 4.5,
      duration: "45 min",
      image: scrubImg?.imageUrl || "",
      imageHint: scrubImg?.imageHint || "scrub",
      description: "Exfoliating sea salt scrub for glowing skin."
    }
  ]

  const filteredServices = SERVICES.filter(s => {
    const matchesCategory = activeCategory === "all" || s.category === activeCategory
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 font-headline">Available Services</h1>
        <p className="text-muted-foreground max-w-2xl">
          Browse our selection of premium beauty and grooming treatments. Book your session today and experience luxury at your doorstep.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search services..." 
            className="pl-10 h-12 rounded-xl bg-card border-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["all", "hair", "skin", "spa", "makeup"].map(cat => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "secondary"}
              className="capitalize rounded-full px-6"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <Card className="group overflow-hidden border-none bg-card hover:shadow-2xl hover:shadow-primary/5 transition-all flex flex-col h-full">
              <div className="relative h-56 w-full bg-muted">
                {service.image && (
                  <Image 
                    src={service.image} 
                    alt={service.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={service.imageHint}
                  />
                )}
                <Badge className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm text-foreground hover:bg-background/90 border-none">
                  {service.category.toUpperCase()}
                </Badge>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-accent px-2 py-1 rounded text-white text-xs font-bold shadow-lg">
                  <Star size={12} fill="currentColor" />
                  {service.rating}
                </div>
              </div>
              <CardContent className="p-6 flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{service.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{service.description}</p>
                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {service.duration}</span>
                  <span className="flex items-center gap-1.5 font-bold text-foreground text-base">${service.price}</span>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 mt-auto">
                <Link href={`/services/${service.id}`} className="w-full">
                  <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 font-semibold h-11">
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {filteredServices.length === 0 && (
        <div className="text-center py-20 bg-card rounded-3xl">
          <p className="text-muted-foreground text-lg">No services found matching your criteria.</p>
          <Button variant="link" onClick={() => {setActiveCategory("all"); setSearchQuery("");}}>Reset filters</Button>
        </div>
      )}
    </div>
  )
}
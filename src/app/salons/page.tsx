
"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Search, SlidersHorizontal } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const SALONS = [
  {
    id: "s1",
    name: "GroomGlow Downtown",
    city: "New York",
    address: "123 Madison Ave, NY",
    rating: 4.9,
    reviews: 245,
    image: PlaceHolderImages.find(img => img.id === "salon-1")?.imageUrl || "",
    categories: ["Hair", "Skin", "Spa"],
    priceRange: "$$$"
  },
  {
    id: "s2",
    name: "The Velvet Chair",
    city: "Los Angeles",
    address: "742 Beverly Hills, LA",
    rating: 4.7,
    reviews: 189,
    image: PlaceHolderImages.find(img => img.id === "salon-2")?.imageUrl || "",
    categories: ["Barber", "Styling"],
    priceRange: "$$"
  },
  {
    id: "s3",
    name: "Zenith Wellness Spa",
    city: "Chicago",
    address: "55 W Wacker Dr, CHI",
    rating: 4.8,
    reviews: 312,
    image: PlaceHolderImages.find(img => img.id === "salon-3")?.imageUrl || "",
    categories: ["Massage", "Skincare"],
    priceRange: "$$$$"
  }
]

export default function SalonsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCity, setActiveCity] = useState("all")

  const cities = ["all", "New York", "Los Angeles", "Chicago"]

  const filteredSalons = SALONS.filter(salon => {
    const matchesSearch = salon.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCity = activeCity === "all" || salon.city === activeCity
    return matchesSearch && matchesCity
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-4 font-headline">Explore Top Salons</h1>
        <p className="text-muted-foreground max-w-2xl">
          Find the best grooming and beauty destinations in your city. Book certified experts for a premium experience.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search by salon name..." 
            className="pl-10 h-12 rounded-xl bg-card border-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {cities.map(city => (
            <Button
              key={city}
              variant={activeCity === city ? "default" : "secondary"}
              className="capitalize rounded-full px-6 whitespace-nowrap"
              onClick={() => setActiveCity(city)}
            >
              {city}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredSalons.map((salon, idx) => (
          <motion.div
            key={salon.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <Card className="group overflow-hidden border-none bg-card hover:shadow-2xl transition-all h-full">
              <div className="relative h-56 w-full">
                {salon.image && (
                  <Image 
                    src={salon.image} 
                    alt={salon.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-accent px-2 py-1 rounded text-white text-xs font-bold shadow-lg">
                  <Star size={12} fill="currentColor" />
                  {salon.rating}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{salon.name}</h3>
                  <span className="text-primary font-mono text-sm">{salon.priceRange}</span>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                  <MapPin size={14} /> {salon.address}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {salon.categories.map(cat => (
                    <Badge key={cat} variant="secondary" className="bg-primary/10 text-primary border-none text-[10px]">
                      {cat.toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Link href={`/salons/${salon.id}`} className="w-full">
                  <Button className="w-full rounded-xl font-semibold h-11">
                    View Services
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredSalons.length === 0 && (
        <div className="text-center py-20 bg-card rounded-3xl">
          <p className="text-muted-foreground text-lg mb-4">No salons found in {activeCity === "all" ? "these cities" : activeCity}.</p>
          <Button variant="outline" onClick={() => {setActiveCity("all"); setSearchQuery("");}}>Clear all filters</Button>
        </div>
      )}
    </div>
  )
}


"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, Phone, Globe, ChevronLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const SERVICES = [
  { id: "1", name: "Classic Men's Haircut", duration: "45 min", price: 35, category: "Hair" },
  { id: "2", name: "Luxury HydraFacial", duration: "60 min", price: 85, category: "Skin" },
  { id: "3", name: "Beard Grooming", duration: "30 min", price: 25, category: "Hair" }
]

export default function SalonDetailPage() {
  const { id } = useParams()
  const salonImg = PlaceHolderImages.find(img => img.id === "salon-1")?.imageUrl || ""

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Link href="/salons" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 group">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Explore
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
            {salonImg && <Image src={salonImg} alt="Salon" fill className="object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h1 className="text-4xl font-bold font-headline mb-2">GroomGlow Downtown</h1>
              <p className="flex items-center gap-2 text-sm opacity-90">
                <MapPin size={16} /> 123 Madison Ave, New York
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Available Services</h2>
            <div className="space-y-4">
              {SERVICES.map((service) => (
                <Card key={service.id} className="bg-card border-none hover:bg-secondary/10 transition-colors">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div>
                      <Badge variant="secondary" className="mb-2 text-[10px] uppercase tracking-wider">{service.category}</Badge>
                      <h4 className="text-lg font-bold">{service.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock size={14} /> {service.duration}
                      </p>
                    </div>
                    <div className="text-right flex flex-col gap-3">
                      <div className="text-xl font-bold">${service.price}</div>
                      <Link href={`/services/${service.id}`}>
                        <Button size="sm">Book Now</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-none">
            <CardHeader>
              <CardTitle className="text-lg">Contact & Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={18} className="text-primary" />
                +1 (212) 555-0123
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Globe size={18} className="text-primary" />
                www.groomglow.com
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Clock size={18} className="text-primary" />
                Mon-Sat: 09:00 AM - 08:00 PM
              </div>
              <div className="pt-4 border-t">
                <h5 className="font-bold mb-3 text-sm flex items-center gap-2">
                  <Star size={16} className="text-accent" fill="currentColor" />
                  4.9 (245 Reviews)
                </h5>
                <Button variant="outline" className="w-full">Read Reviews</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Clock, ShieldCheck, Calendar, ChevronLeft, Scissors, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function ServiceDetailPage() {
  const { id } = useParams()
  
  const facialImg = PlaceHolderImages.find(img => img.id === "service-facial")
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith("gallery-"))

  const service = {
    id: id,
    name: "Luxury Hydrafacial Ritual",
    category: "SKINCARE",
    price: 85,
    rating: 4.9,
    reviews: 124,
    duration: "60 min",
    image: facialImg?.imageUrl || null,
    imageHint: facialImg?.imageHint || "facial",
    description: "Experience our signature multi-step treatment in the tranquility of our private skin suite. Our Hydrafacial cleanses, evenly exfoliates and extracts to remove impurities and dead skin cells while replenishing vital nutrients. This salon-exclusive treatment delivers immediate, clinical-grade results.",
    highlights: ["Deep Cleansing", "Infusion of Serums", "Pore Extraction", "Lymphatic Drainage"],
    includes: ["Personal Consultation", "Face Cleansing", "Gentle Exfoliation", "Pore Extraction", "Hydration Mask", "Neck & Shoulder Massage"]
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link href="/services" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 group">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Services
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image */}
        <div className="flex flex-col gap-4">
          <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl bg-muted">
            {service.image && (
              <Image 
                src={service.image} 
                alt={service.name} 
                fill 
                className="object-cover"
                data-ai-hint={service.imageHint}
                priority
              />
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="relative h-24 rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity bg-muted">
                {img.imageUrl && (
                  <Image src={img.imageUrl} alt="Gallery" fill className="object-cover" data-ai-hint={img.imageHint} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col gap-8">
          <div>
            <Badge className="mb-4 bg-primary/10 text-primary border-none text-xs tracking-widest">{service.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{service.name}</h1>
            <div className="flex items-center gap-4 text-sm font-medium">
              <div className="flex items-center gap-1 text-accent">
                <Star size={18} fill="currentColor" />
                <span className="text-foreground">{service.rating}</span>
                <span className="text-muted-foreground">({service.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock size={18} />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center gap-1 text-primary">
                <MapPin size={18} />
                <span>Downtown Branch</span>
              </div>
            </div>
          </div>

          <div className="text-muted-foreground leading-relaxed">
            <p>{service.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-none shadow-none">
              <CardContent className="p-0">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Scissors size={18} className="text-primary" />
                  What to expect
                </h4>
                <ul className="space-y-2 text-sm">
                  {service.includes.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-card border-none shadow-none">
              <CardContent className="p-0">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-accent" />
                  Salon Safety
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>UV-sterilized tools</li>
                  <li>Medical-grade skincare products</li>
                  <li>Certified aesthetic specialists</li>
                  <li>HEPA air filtration</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="sticky bottom-6 lg:static mt-auto pt-8 border-t bg-background/80 backdrop-blur-sm -mx-4 px-4 lg:mx-0 lg:px-0">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-muted-foreground text-sm font-medium block">Appointment Price</span>
                <span className="text-3xl font-bold">${service.price}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-muted-foreground block">Includes salon access</span>
                <span className="text-xs text-green-500 font-medium">Reschedule free up to 24h</span>
              </div>
            </div>
            <Link href="/booking/schedule/123">
              <Button size="lg" className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 gap-2">
                <Calendar size={20} />
                Check Availability
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, MessageSquare, AlertTriangle, ChevronRight, Clock, MapPin } from "lucide-react"
import { motion } from "framer-motion"

const MapTracker = dynamic(() => import("@/components/booking/MapTracker"), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse" />
})

export default function TrackingPage({ params }: { params: { id: string } }) {
  // Mock live positions
  const [beauticianPos, setBeauticianPos] = useState<[number, number]>([51.505, -0.09])
  const [eta, setEta] = useState(12)
  
  const customerPos: [number, number] = [51.51, -0.08]
  const route: [number, number][] = [
    [51.505, -0.09],
    [51.507, -0.085],
    [51.51, -0.08]
  ]

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setBeauticianPos(prev => [prev[0] + 0.0001, prev[1] + 0.0002])
      setEta(prev => Math.max(1, prev - 1))
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-[calc(100vh-64px)] overflow-hidden flex flex-col md:flex-row">
      {/* Sidebar Info - Mobile Bottom, Desktop Left */}
      <div className="z-20 w-full md:w-[400px] md:h-full bg-background border-r p-6 order-2 md:order-1 flex flex-col gap-6 shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between">
          <Badge className="bg-primary/20 text-primary border-none">ON THE WAY</Badge>
          <span className="text-xs text-muted-foreground font-mono">ID: #{params.id}</span>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold font-headline">Arrival in {eta} min</h2>
          <p className="text-muted-foreground flex items-center gap-1 text-sm">
            <MapPin size={14} /> 1.2 miles away
          </p>
        </div>

        <Card className="bg-secondary/20 border-none">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-muted overflow-hidden">
                <img src="https://picsum.photos/seed/beautician-1/100/100" alt="Stylist" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold">Marco Rossi</h4>
              <p className="text-xs text-muted-foreground">Expert Stylist • 4.9 ★</p>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="secondary" className="rounded-full bg-primary/10 text-primary hover:bg-primary/20">
                <MessageSquare size={18} />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full bg-primary/10 text-primary hover:bg-primary/20">
                <Phone size={18} />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Order Summary</h4>
          <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-card">
            <span>Classic Men's Haircut</span>
            <span className="font-bold">$35.00</span>
          </div>
        </div>

        <div className="mt-auto pt-6 flex flex-col gap-3">
          <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10 h-12 rounded-xl flex items-center gap-2">
            <AlertTriangle size={18} />
            SOS - Emergency Assistance
          </Button>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
            Cancel Booking
          </Button>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 h-full z-0 order-1 md:order-2">
        <MapTracker 
          customerPos={customerPos} 
          beauticianPos={beauticianPos} 
          route={route} 
        />
        
        {/* Floating Map Controls Overlay (Mobile Only) */}
        <div className="absolute top-4 right-4 z-20 md:hidden flex flex-col gap-2">
           <Button size="icon" className="bg-background text-foreground shadow-lg"><MapPin size={20}/></Button>
        </div>
      </div>
    </div>
  )
}

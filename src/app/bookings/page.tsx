
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, ChevronRight, User } from "lucide-react"
import Link from "next/link"

const MOCK_BOOKINGS = [
  {
    id: "BK-9021",
    service: "Classic Men's Haircut",
    salon: "GroomGlow Downtown",
    date: "Dec 15, 2023",
    time: "02:00 PM",
    status: "upcoming",
    price: 35
  },
  {
    id: "BK-4412",
    service: "Luxury Hydrafacial",
    salon: "Zenith Wellness Spa",
    date: "Dec 08, 2023",
    time: "11:00 AM",
    status: "completed",
    price: 85
  }
]

export default function MyBookingsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline mb-2">My Appointments</h1>
          <p className="text-muted-foreground">Manage your upcoming and past salon visits.</p>
        </div>
        <Link href="/salons">
          <Button variant="outline" className="rounded-full">Book New Service</Button>
        </Link>
      </div>

      <div className="space-y-6">
        {MOCK_BOOKINGS.map((booking) => (
          <Card key={booking.id} className="bg-card border-none shadow-lg overflow-hidden group">
            <CardContent className="p-0 flex flex-col md:flex-row">
              <div className="p-6 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant={booking.status === "upcoming" ? "default" : "secondary"} className="capitalize">
                    {booking.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">{booking.id}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{booking.service}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    {booking.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary" />
                    {booking.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    {booking.salon}
                  </div>
                </div>
              </div>
              <div className="bg-secondary/20 p-6 flex flex-col justify-center items-center md:items-end md:w-48 gap-4">
                <div className="text-2xl font-bold">${booking.price}</div>
                {booking.status === "upcoming" ? (
                  <Link href={`/booking/track/${booking.id}`}>
                    <Button size="sm" className="w-full gap-2">
                      Track <ChevronRight size={14} />
                    </Button>
                  </Link>
                ) : (
                  <Button size="sm" variant="ghost" className="w-full text-xs">Rebook</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

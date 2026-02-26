
"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Clock, ChevronLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", 
  "01:00 PM", "02:00 PM", "03:00 PM", 
  "04:00 PM", "05:00 PM", "06:00 PM"
]

export default function ScheduleBookingPage() {
  const { id } = useParams()
  const router = useRouter()
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isBooked, setIsBooked] = useState(false)

  const handleBooking = () => {
    if (!date || !selectedTime) return
    setIsBooked(true)
    setTimeout(() => {
      router.push("/bookings")
    }, 2000)
  }

  if (isBooked) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-primary mb-6"
        >
          <CheckCircle2 size={80} />
        </motion.div>
        <h1 className="text-3xl font-bold mb-4 font-headline">Booking Confirmed!</h1>
        <p className="text-muted-foreground">Redirecting to your appointments...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href={`/services/${id}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 group">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Service Details
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-card border-none">
          <CardHeader>
            <CardTitle className="text-lg">Select Date</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border-none mx-auto"
              disabled={(date) => date < new Date() || date.getDay() === 0}
            />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="bg-card border-none">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock size={20} className="text-primary" />
                Available Times
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {TIME_SLOTS.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    className="text-xs h-10 border-border/50"
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-none">
            <CardContent className="p-6">
              <h4 className="font-bold mb-2">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service ID</span>
                  <span className="font-mono">{id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>{date?.toLocaleDateString() || "Not selected"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span>{selectedTime || "Not selected"}</span>
                </div>
              </div>
              <Button 
                className="w-full mt-6 h-12 rounded-xl font-bold" 
                disabled={!date || !selectedTime}
                onClick={handleBooking}
              >
                Confirm Appointment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

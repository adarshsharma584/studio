"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"
import { MapPin, Navigation } from "lucide-react"

// Fix for default Leaflet icon issue
const createCustomIcon = (color: string, iconType: 'user' | 'beautician') => {
  return L.divIcon({
    html: `<div class="relative">
             <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-${color === 'teal' ? '[#14B8A6]' : '[#D97706]'}">
               <div class="${color === 'teal' ? 'text-[#14B8A6]' : 'text-[#D97706]'}">
                 ${iconType === 'user' ? '👤' : '✂️'}
               </div>
             </div>
             ${iconType === 'beautician' ? `<div class="absolute inset-0 bg-primary/30 rounded-full animate-ping -z-10"></div>` : ''}
           </div>`,
    className: 'custom-leaflet-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  })
}

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap()
  map.setView(center)
  return null
}

export default function MapTracker({ 
  customerPos, 
  beauticianPos, 
  route 
}: { 
  customerPos: [number, number], 
  beauticianPos: [number, number],
  route: [number, number][]
}) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return <div className="w-full h-full bg-muted animate-pulse rounded-lg" />

  return (
    <MapContainer 
      center={beauticianPos} 
      zoom={15} 
      className="w-full h-full"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <ChangeView center={beauticianPos} />
      
      {/* Route Path */}
      <Polyline 
        positions={route} 
        color="#14B8A6" 
        weight={5} 
        opacity={0.6} 
        dashArray="10, 10" 
      />

      {/* Customer Location */}
      <Marker position={customerPos} icon={createCustomIcon('gold', 'user')}>
        <Popup>You are here</Popup>
      </Marker>

      {/* Beautician Location */}
      <Marker position={beauticianPos} icon={createCustomIcon('teal', 'beautician')}>
        <Popup>Your stylist is on the way!</Popup>
      </Marker>
    </MapContainer>
  )
}

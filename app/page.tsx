"use client"

import { useState, useEffect } from "react"
import { Footer } from "@/components/footer"
import { LocationPrompt } from "@/components/location-prompt"
import { CarouselSection } from "@/components/carousel-section"
import { CropRecommendations } from "@/components/crop-recommendations"
import { EnhancedChatbot } from "@/components/enhanced-chatbot"
import { WeatherAlerts } from "@/components/weather-alerts"

export default function HomePage() {
  const [locationGranted, setLocationGranted] = useState(false)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    // Check if location was previously granted
    const locationStatus = localStorage.getItem("locationGranted")
    if (locationStatus === "true") {
      setLocationGranted(true)
    }
  }, [])

  const handleLocationGranted = (location: { lat: number; lng: number }) => {
    setUserLocation(location)
    setLocationGranted(true)
    localStorage.setItem("locationGranted", "true")
  }

  return (
    <div className="min-h-screen flex flex-col">
      {!locationGranted && <LocationPrompt onLocationGranted={handleLocationGranted} />}

      <main className="flex-1">
        {/* Hero Carousel Section */}
        <CarouselSection />

        <div className="container px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="h-80">
              <CropRecommendations userLocation={userLocation} disabled={!locationGranted} />
            </div>
            <div className="h-80">
              <EnhancedChatbot disabled={!locationGranted} />
            </div>
            <div className="h-80">
              <WeatherAlerts userLocation={userLocation} disabled={!locationGranted} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

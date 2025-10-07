"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, AlertCircle } from "lucide-react"

interface LocationPromptProps {
  onLocationGranted: (location: { lat: number; lng: number }) => void
}

export function LocationPrompt({ onLocationGranted }: LocationPromptProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAllowLocation = () => {
    setIsLoading(true)
    setError(null)

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          onLocationGranted(location)
          setIsLoading(false)
        },
        (error) => {
          setError("Unable to access location. Please enable location services.")
          setIsLoading(false)
        },
      )
    } else {
      setError("Geolocation is not supported by this browser.")
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>Location Access Required</CardTitle>
          <CardDescription>
            We need your location to provide personalized crop recommendations, soil analysis, and local weather
            information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center space-x-2 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}
          <Button onClick={handleAllowLocation} disabled={isLoading} className="w-full">
            {isLoading ? "Getting Location..." : "Allow Location Access"}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Your location data is used only for agricultural recommendations and is not shared with third parties.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, ArrowRight, MapPin, Thermometer, Droplets, Wind } from "lucide-react"
import Link from "next/link"

interface WeatherAlertsProps {
  userLocation?: { lat: number; lng: number } | null
  disabled?: boolean
}

export function WeatherAlerts({ userLocation, disabled = false }: WeatherAlertsProps) {
  const [currentTemp, setCurrentTemp] = useState<number | null>(null)
  const [location, setLocation] = useState<string>("Your Location")

  useEffect(() => {
    // Mock weather data for display
    setCurrentTemp(28)
    setLocation("Current Location")
  }, [])

  return (
    <Card
      className={`h-full flex flex-col ${disabled ? "opacity-50 pointer-events-none" : ""} hover:shadow-lg transition-shadow border-orange-200 dark:border-orange-700`}
    >
      <CardHeader className="pb-2 px-3 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <Cloud className="h-4 w-4 text-orange-600 dark:text-orange-300" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold text-orange-800 dark:text-orange-50">
                Weather & Alerts
              </CardTitle>
              <CardDescription className="text-xs text-orange-600 dark:text-orange-300">Real-time data</CardDescription>
            </div>
          </div>
          <Thermometer className="h-3 w-3 text-orange-600 dark:text-orange-300" />
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between px-3 pb-3">
        <div className="space-y-2">
          <div className="text-center py-1">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-300 mb-1">{currentTemp || "--"}°C</div>
            <div className="flex items-center justify-center space-x-1 text-xs text-gray-600 dark:text-gray-300 font-medium">
              <MapPin className="h-3 w-3" />
              <span>Current</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-1.5 bg-orange-50 dark:bg-orange-900/30 rounded-md">
              <div className="flex items-center space-x-2">
                <Droplets className="h-3 w-3 text-orange-600 dark:text-orange-300" />
                <span className="text-xs font-medium text-orange-800 dark:text-orange-50">Humidity</span>
              </div>
              <span className="text-xs font-bold text-orange-600 dark:text-orange-300 bg-orange-100 dark:bg-orange-800/50 px-1.5 py-0.5 rounded">
                65%
              </span>
            </div>
            <div className="flex items-center justify-between p-1.5 bg-orange-50 dark:bg-orange-900/30 rounded-md">
              <div className="flex items-center space-x-2">
                <Wind className="h-3 w-3 text-orange-600 dark:text-orange-300" />
                <span className="text-xs font-medium text-orange-800 dark:text-orange-50">Wind</span>
              </div>
              <span className="text-xs font-bold text-orange-600 dark:text-orange-300 bg-orange-100 dark:bg-orange-800/50 px-1.5 py-0.5 rounded">
                12 km/h
              </span>
            </div>
          </div>
        </div>

        <Link href="/weather" className="w-full mt-2">
          <div className="flex items-center justify-center space-x-2 p-2 bg-orange-600 hover:bg-orange-700 dark:bg-orange-700 dark:hover:bg-orange-600 text-white rounded-lg transition-all duration-200">
            <span className="text-xs font-semibold">View Weather</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}

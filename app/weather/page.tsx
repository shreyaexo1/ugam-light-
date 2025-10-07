"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Cloud, CloudRain, AlertTriangle, Thermometer, Droplets, Wind, MapPin, Eye, Volume2 } from "lucide-react"

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState({
    location: { name: "Your Location", country: "India" },
    current: {
      temperature: 28,
      humidity: 65,
      windSpeed: 12,
      condition: "Partly Cloudy",
      description: "partly cloudy",
      visibility: 10,
      rainChance: 30,
    },
    alerts: [
      {
        type: "none" as const,
        title: "No Weather Alerts",
        description: "Current weather conditions are favorable for farming activities.",
      },
    ],
  })

  const speakWeather = () => {
    const text = `Current weather: ${weatherData.current.temperature} degrees celsius, ${weatherData.current.description}, humidity ${weatherData.current.humidity} percent, wind speed ${weatherData.current.windSpeed} kilometers per hour.`
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "en-US"
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Weather & Alerts</h1>
            <p className="text-muted-foreground">Real-time weather conditions and farming alerts</p>
          </div>
          <Button variant="outline" onClick={speakWeather}>
            <Volume2 className="h-4 w-4 mr-2" />
            Listen to Weather
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Current Weather Card */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cloud className="h-6 w-6 text-primary" />
                <CardTitle>Current Weather</CardTitle>
              </div>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{weatherData.location.name}</span>
              </div>
            </div>
            <CardDescription>Live weather conditions for your location</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg">
                <Thermometer className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="text-3xl font-bold">{weatherData.current.temperature}°C</p>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                <Droplets className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold">{weatherData.current.humidity}%</p>
                  <p className="text-sm text-muted-foreground">Humidity</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg">
                <Wind className="h-8 w-8 text-gray-500" />
                <div>
                  <p className="text-2xl font-bold">{weatherData.current.windSpeed}</p>
                  <p className="text-sm text-muted-foreground">km/h</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg">
                <CloudRain className="h-8 w-8 text-indigo-500" />
                <div>
                  <p className="text-2xl font-bold">{weatherData.current.rainChance}%</p>
                  <p className="text-sm text-muted-foreground">Rain Chance</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                <Eye className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold">{weatherData.current.visibility}</p>
                  <p className="text-sm text-muted-foreground">km visibility</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weather Alerts Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Weather Alerts</span>
            </CardTitle>
            <CardDescription>Important weather notifications for farming</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weatherData.alerts.map((alert, index) => (
                <Alert
                  key={index}
                  className={
                    alert.type === "severe"
                      ? "border-red-200 bg-red-50"
                      : alert.type === "moderate"
                        ? "border-orange-200 bg-orange-50"
                        : "border-green-200 bg-green-50"
                  }
                >
                  <AlertTriangle
                    className={`h-4 w-4 ${
                      alert.type === "severe"
                        ? "text-red-600"
                        : alert.type === "moderate"
                          ? "text-orange-600"
                          : "text-green-600"
                    }`}
                  />
                  <AlertDescription
                    className={
                      alert.type === "severe"
                        ? "text-red-800"
                        : alert.type === "moderate"
                          ? "text-orange-800"
                          : "text-green-800"
                    }
                  >
                    <strong>{alert.title}:</strong> {alert.description}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Volume2, ArrowLeft, TrendingUp, Calendar, Droplets } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const cropData = {
  rice: {
    name: "Rice",
    image: "/rice-crop.jpg",
    benefits: "High yield, suitable for monsoon season, excellent water retention",
    marketValue: "₹2,500/quintal",
    suitability: 95,
    description:
      "Rice is a staple crop that thrives in monsoon conditions. It requires adequate water supply and is best grown in clayey soil with good water retention capacity.",
    plantingTime: "June - July (Kharif season)",
    harvestTime: "November - December",
    waterRequirement: "High (1500-2000mm annually)",
    temperature: "20-35°C optimal range",
    soilType: "Clayey, loamy soil with pH 5.5-7.0",
    fertilizers: "NPK 120:60:40 kg/hectare recommended",
    expectedYield: "40-50 quintals per hectare",
    marketTrends: "Stable demand, government procurement available",
  },
  wheat: {
    name: "Wheat",
    image: "/wheat-crop.jpg",
    benefits: "Good for winter season, stable market demand, drought resistant",
    marketValue: "₹2,200/quintal",
    suitability: 88,
    description:
      "Wheat is a major winter crop that grows well in cooler temperatures. It's drought-resistant and has consistent market demand throughout the year.",
    plantingTime: "November - December (Rabi season)",
    harvestTime: "March - April",
    waterRequirement: "Medium (450-650mm annually)",
    temperature: "15-25°C optimal range",
    soilType: "Well-drained loamy soil with pH 6.0-7.5",
    fertilizers: "NPK 150:75:50 kg/hectare recommended",
    expectedYield: "35-45 quintals per hectare",
    marketTrends: "Strong export potential, consistent pricing",
  },
  sugarcane: {
    name: "Sugarcane",
    image: "/placeholder-crop.jpg",
    benefits: "Long-term crop, high profit potential, multiple harvests",
    marketValue: "₹350/quintal",
    suitability: 82,
    description:
      "Sugarcane is a long-duration crop that provides multiple harvests. It requires consistent water supply and warm climate conditions.",
    plantingTime: "February - March (Spring planting)",
    harvestTime: "December - March (12-18 months)",
    waterRequirement: "Very High (2000-2500mm annually)",
    temperature: "26-32°C optimal range",
    soilType: "Deep, well-drained fertile soil with pH 6.5-7.5",
    fertilizers: "NPK 280:90:90 kg/hectare recommended",
    expectedYield: "800-1200 quintals per hectare",
    marketTrends: "Sugar industry demand, ethanol production potential",
  },
}

export default function CropDetailPage() {
  const params = useParams()
  const cropId = params.id as string
  const [isPlaying, setIsPlaying] = useState(false)

  const crop = cropData[cropId as keyof typeof cropData]

  if (!crop) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-1 container px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Crop Not Found</h1>
            <Link href="/">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleSpeakDetails = () => {
    if ("speechSynthesis" in window) {
      const text = `${crop.name} crop details: ${crop.description} Market value is ${crop.marketValue}. Planting time: ${crop.plantingTime}. Harvest time: ${crop.harvestTime}. Expected yield: ${crop.expectedYield}. ${crop.benefits}`

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.onstart = () => setIsPlaying(true)
      utterance.onend = () => setIsPlaying(false)

      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-6">
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Crop Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="relative">
              <div className="relative">
                <Image
                  src={crop.image || "/placeholder.svg"}
                  alt={crop.name}
                  width={500}
                  height={300}
                  className="rounded-lg object-cover w-full h-64"
                />
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute top-4 right-4"
                  onClick={handleSpeakDetails}
                  disabled={isPlaying}
                >
                  <Volume2 className={`h-4 w-4 ${isPlaying ? "animate-pulse" : ""}`} />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-primary mb-2">{crop.name}</h1>
                <div className="flex items-center space-x-2 mb-4">
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {crop.suitability}% Suitable
                  </Badge>
                  <Badge variant="outline" className="text-lg px-3 py-1">
                    {crop.marketValue}
                  </Badge>
                </div>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed">{crop.description}</p>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Key Benefits:</h3>
                <p className="text-sm">{crop.benefits}</p>
              </div>
            </div>
          </div>

          {/* Detailed Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Planting Schedule</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-medium">Planting Time:</p>
                  <p className="text-sm text-muted-foreground">{crop.plantingTime}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Harvest Time:</p>
                  <p className="text-sm text-muted-foreground">{crop.harvestTime}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Droplets className="h-5 w-5 text-primary" />
                  <span>Growing Conditions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-medium">Water Requirement:</p>
                  <p className="text-sm text-muted-foreground">{crop.waterRequirement}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Temperature:</p>
                  <p className="text-sm text-muted-foreground">{crop.temperature}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Market Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-medium">Current Price:</p>
                  <p className="text-sm text-muted-foreground">{crop.marketValue}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Market Trends:</p>
                  <p className="text-sm text-muted-foreground">{crop.marketTrends}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Soil Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{crop.soilType}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fertilizer Recommendation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{crop.fertilizers}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expected Yield</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{crop.expectedYield}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

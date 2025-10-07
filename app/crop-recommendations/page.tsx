"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sprout, TrendingUp, Volume2 } from "lucide-react"
import Link from "next/link"

const crops = [
  {
    id: "rice",
    name: "Rice",
    image: "/lush-rice-field.png",
    benefits: "High yield, suitable for monsoon season, excellent water retention",
    marketValue: "₹2,500/quintal",
    suitability: 95,
    season: "Kharif",
    duration: "120-150 days",
    details:
      "Rice is a staple crop that thrives in your region's climate. With proper irrigation and fertilization, you can expect excellent yields. The current market demand is high, making it a profitable choice.",
  },
  {
    id: "wheat",
    name: "Wheat",
    image: "/placeholder-f5g3n.png",
    benefits: "Good for winter season, stable market demand, drought resistant",
    marketValue: "₹2,200/quintal",
    suitability: 88,
    season: "Rabi",
    duration: "110-130 days",
    details:
      "Wheat is an excellent winter crop for your soil type. It requires minimal water compared to rice and has consistent market demand. The variety recommended for your area shows good resistance to common diseases.",
  },
  {
    id: "sugarcane",
    name: "Sugarcane",
    image: "/placeholder-20kgx.png",
    benefits: "Long-term crop, high profit potential, multiple harvests",
    marketValue: "₹350/quintal",
    suitability: 82,
    season: "Annual",
    duration: "12-18 months",
    details:
      "Sugarcane is a long-term investment crop that can provide multiple harvests. While it requires more initial investment and water, the profit margins are substantial. Your soil conditions are favorable for sugarcane cultivation.",
  },
]

export default function CropRecommendationsPage() {
  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "en-US"
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Crop Recommendations</h1>
        <p className="text-muted-foreground">
          AI-powered crop suggestions based on your location, soil, and market conditions
        </p>
      </div>

      <div className="grid gap-6">
        {crops.map((crop) => (
          <Card key={crop.id} className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={crop.image || "/placeholder.svg"}
                  alt={crop.name}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <CardHeader className="p-0 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Sprout className="h-6 w-6 text-primary" />
                      <CardTitle className="text-2xl">{crop.name}</CardTitle>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {crop.suitability}% suitable
                      </Badge>
                      <Button variant="outline" size="sm" onClick={() => speakText(`${crop.name}. ${crop.details}`)}>
                        <Volume2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex space-x-4 text-sm text-muted-foreground">
                    <span>Season: {crop.season}</span>
                    <span>Duration: {crop.duration}</span>
                  </div>
                </CardHeader>

                <CardContent className="p-0 space-y-4">
                  <p className="text-muted-foreground">{crop.details}</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Benefits</h4>
                      <p className="text-sm text-muted-foreground">{crop.benefits}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>Market Value</span>
                      </h4>
                      <p className="text-lg font-bold text-primary">{crop.marketValue}</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={`/crop/${crop.id}`}>
                      <Button>View Full Details</Button>
                    </Link>
                    <Button variant="outline">Add to Plan</Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

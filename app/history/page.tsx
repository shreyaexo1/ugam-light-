"use client"

import { useState } from "react"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Sprout, Volume2, TrendingUp } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface HistoryEntry {
  id: string
  month: string
  year: number
  crops: CropRecommendation[]
}

interface CropRecommendation {
  name: string
  suitability: number
  benefits: string
  marketValue: string
  searchDate: Date
}

const mockHistory: HistoryEntry[] = [
  {
    id: "1",
    month: "January",
    year: 2025,
    crops: [
      {
        name: "Rice",
        suitability: 95,
        benefits: "High yield, suitable for monsoon season",
        marketValue: "₹2,500/quintal",
        searchDate: new Date("2025-01-15"),
      },
      {
        name: "Wheat",
        suitability: 88,
        benefits: "Good for winter season, stable market",
        marketValue: "₹2,200/quintal",
        searchDate: new Date("2025-01-10"),
      },
    ],
  },
  {
    id: "2",
    month: "December",
    year: 2024,
    crops: [
      {
        name: "Cotton",
        suitability: 82,
        benefits: "Cash crop, good export demand",
        marketValue: "₹6,500/quintal",
        searchDate: new Date("2024-12-20"),
      },
      {
        name: "Sugarcane",
        suitability: 78,
        benefits: "Long-term crop, high profit potential",
        marketValue: "₹350/quintal",
        searchDate: new Date("2024-12-15"),
      },
      {
        name: "Maize",
        suitability: 75,
        benefits: "Versatile crop, multiple uses",
        marketValue: "₹2,000/quintal",
        searchDate: new Date("2024-12-05"),
      },
    ],
  },
  {
    id: "3",
    month: "November",
    year: 2024,
    crops: [
      {
        name: "Soybean",
        suitability: 85,
        benefits: "High protein content, good market demand",
        marketValue: "₹4,200/quintal",
        searchDate: new Date("2024-11-25"),
      },
    ],
  },
]

export default function HistoryPage() {
  const { isAuthenticated } = useAuth()
  const [selectedYear, setSelectedYear] = useState<string>("2025")
  const [isPlaying, setIsPlaying] = useState(false)

  const availableYears = Array.from(new Set(mockHistory.map((entry) => entry.year.toString()))).sort(
    (a, b) => Number.parseInt(b) - Number.parseInt(a),
  )

  const filteredHistory = mockHistory.filter((entry) => entry.year.toString() === selectedYear)

  const handleVoiceRecommendation = (crops: CropRecommendation[]) => {
    if ("speechSynthesis" in window) {
      const text = `Crop recommendations: ${crops
        .map((crop) => `${crop.name} with ${crop.suitability}% suitability`)
        .join(", ")}`

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.onstart = () => setIsPlaying(true)
      utterance.onend = () => setIsPlaying(false)

      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="container px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Crop Recommendation History</h1>
            <p className="text-muted-foreground">View your past crop recommendations organized by year and month</p>
          </div>

          {!isAuthenticated ? (
            <Card className="border-orange-200 bg-orange-50 max-w-md mx-auto">
              <CardContent className="pt-6">
                <p className="text-center text-orange-800">Please login to view your crop recommendation history.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Year Selector */}
              <div className="flex justify-center">
                <div className="w-48">
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableYears.map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* History Timeline */}
              <div className="space-y-6">
                {filteredHistory.length === 0 ? (
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-center text-muted-foreground">
                        No crop recommendations found for {selectedYear}
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredHistory.map((entry) => (
                    <Card key={entry.id} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            <CardTitle className="text-xl">
                              {entry.month} {entry.year}
                            </CardTitle>
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleVoiceRecommendation(entry.crops)}
                            disabled={isPlaying}
                          >
                            <Volume2 className={`h-4 w-4 ${isPlaying ? "animate-pulse" : ""}`} />
                          </Button>
                        </div>
                        <CardDescription>{entry.crops.length} crop recommendations</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {entry.crops.map((crop, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-card">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-2">
                                  <Sprout className="h-4 w-4 text-primary" />
                                  <span className="font-medium">{crop.name}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="secondary">{crop.suitability}%</Badge>
                                  <TrendingUp className="h-4 w-4 text-green-600" />
                                </div>
                              </div>
                              <div className="space-y-2 text-sm">
                                <p className="text-muted-foreground">
                                  <strong>Benefits:</strong> {crop.benefits}
                                </p>
                                <p className="text-muted-foreground">
                                  <strong>Market Value:</strong> {crop.marketValue}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Searched on {crop.searchDate.toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {/* Summary Statistics */}
              {filteredHistory.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Year Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-primary">
                          {filteredHistory.reduce((acc, entry) => acc + entry.crops.length, 0)}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Recommendations</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{filteredHistory.length}</p>
                        <p className="text-sm text-muted-foreground">Months Active</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">
                          {Math.round(
                            filteredHistory.reduce((acc, entry) => {
                              const avgSuitability =
                                entry.crops.reduce((sum, crop) => sum + crop.suitability, 0) / entry.crops.length
                              return acc + avgSuitability
                            }, 0) / filteredHistory.length,
                          )}
                          %
                        </p>
                        <p className="text-sm text-muted-foreground">Average Suitability</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

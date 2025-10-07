"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"

interface CropRecommendationsProps {
  userLocation: { lat: number; lng: number } | null
  disabled: boolean
}

export function CropRecommendations({ userLocation, disabled }: CropRecommendationsProps) {
  return (
    <Card
      className={`h-full flex flex-col ${disabled ? "opacity-50 pointer-events-none" : ""} hover:shadow-lg transition-shadow border-green-200 dark:border-green-700`}
    >
      <CardHeader className="pb-2 px-3 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <Sprout className="h-4 w-4 text-green-600 dark:text-green-300" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold text-green-800 dark:text-green-50">
                Crop Recommendations
              </CardTitle>
              <CardDescription className="text-xs text-green-600 dark:text-green-300">AI-powered</CardDescription>
            </div>
          </div>
          <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-300" />
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between px-3 pb-3">
        <div className="space-y-2">
          <div className="text-center py-1">
            <div className="text-2xl font-bold text-green-600 dark:text-green-300 mb-1">3</div>
            <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">Top crops</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-1.5 bg-green-50 dark:bg-green-900/30 rounded-md">
              <span className="text-xs font-medium text-green-800 dark:text-green-50">Rice</span>
              <span className="text-xs font-bold text-green-600 dark:text-green-300 bg-green-100 dark:bg-green-800/50 px-1.5 py-0.5 rounded">
                95%
              </span>
            </div>
            <div className="flex items-center justify-between p-1.5 bg-green-50 dark:bg-green-900/30 rounded-md">
              <span className="text-xs font-medium text-green-800 dark:text-green-50">Wheat</span>
              <span className="text-xs font-bold text-green-600 dark:text-green-300 bg-green-100 dark:bg-green-800/50 px-1.5 py-0.5 rounded">
                88%
              </span>
            </div>
          </div>
        </div>

        <Link href="/crop-recommendations" className="w-full mt-2">
          <div className="flex items-center justify-center space-x-2 p-2 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white rounded-lg transition-all duration-200">
            <span className="text-xs font-semibold">View Details</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}

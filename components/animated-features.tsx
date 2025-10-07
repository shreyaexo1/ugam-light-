"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sprout, Users, TrendingUp, Shield } from "lucide-react"

const features = [
  {
    icon: Sprout,
    title: "AI-Powered Recommendations",
    description: "Get personalized crop suggestions based on your soil, weather, and location",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: Users,
    title: "Direct Market Access",
    description: "Connect directly with wholesalers and get fair prices for your crops",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    title: "Market Intelligence",
    description: "Real-time price tracking and market trends to maximize your profits",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Shield,
    title: "Disease Detection",
    description: "Upload crop images for instant disease identification and treatment advice",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
]

export function AnimatedFeatures() {
  const [visibleFeatures, setVisibleFeatures] = useState<number[]>([])

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleFeatures((prev) => {
        if (prev.length < features.length) {
          return [...prev, prev.length]
        }
        return prev
      })
    }, 200)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Why Choose Ugam?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Empowering farmers with cutting-edge technology for smarter agricultural decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleFeatures.includes(index)

            return (
              <Card
                key={index}
                className={`transition-all duration-500 transform ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                } hover:shadow-lg hover:-translate-y-1`}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">10,000+ Farmers</Badge>
            <Badge variant="secondary">500+ Wholesalers</Badge>
            <Badge variant="secondary">95% Accuracy</Badge>
            <Badge variant="secondary">24/7 Support</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}

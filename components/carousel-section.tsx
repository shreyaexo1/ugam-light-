"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const carouselImages = [
  {
    src: "/modern-farming-with-technology-and-green-crops.jpg",
    alt: "Modern farming with technology",
    title: "Smart Agriculture Solutions",
    description: "Revolutionizing farming with AI-powered insights",
  },
  {
    src: "/healthy-crops-growing-in-fertile-soil.jpg",
    alt: "Healthy crops growing",
    title: "Optimal Crop Selection",
    description: "Choose the right crops for your soil and climate",
  },
  {
    src: "/farmer-using-mobile-app-in-field.jpg",
    alt: "Farmer using mobile app",
    title: "Digital Farming Tools",
    description: "Access expert advice anytime, anywhere",
  },
  {
    src: "/agricultural-marketplace.png",
    alt: "Agricultural marketplace",
    title: "Connect with Markets",
    description: "Direct access to buyers and fair pricing",
  },
]

export function CarouselSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  return (
    <section className="relative h-96 overflow-hidden">
      <div className="relative h-full">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="h-full bg-cover bg-center relative" style={{ backgroundImage: `url(${image.src})` }}>
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center text-center text-white">
                <div className="max-w-2xl px-4">
                  <h2 className="text-4xl font-bold mb-4">{image.title}</h2>
                  <p className="text-xl">{image.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 text-white hover:bg-white/30"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 text-white hover:bg-white/30"
        onClick={nextSlide}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

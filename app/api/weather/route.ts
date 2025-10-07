import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  if (!lat || !lng) {
    return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
  }

  try {
    const API_KEY = process.env.OPENWEATHER_API_KEY

    if (!API_KEY || API_KEY === "demo_key") {
      // Return mock weather data when API key is not configured
      const mockData = {
        location: {
          name: "Demo Location",
          country: "IN",
        },
        current: {
          temperature: 28,
          humidity: 65,
          windSpeed: 12,
          condition: "Clear",
          description: "clear sky",
          icon: "01d",
          visibility: 10,
          pressure: 1013,
          feelsLike: 32,
        },
        raw: {
          weather: [{ main: "Clear", description: "clear sky" }],
          main: { temp: 28, humidity: 65, pressure: 1013 },
          wind: { speed: 3.3 },
        },
      }
      return NextResponse.json(mockData)
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`,
      { next: { revalidate: 300 } },
    )

    if (!response.ok) {
      throw new Error("Weather API request failed")
    }

    const data = await response.json()

    const processedData = {
      location: {
        name: data.name,
        country: data.sys.country,
      },
      current: {
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind?.speed * 3.6 || 0),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        visibility: Math.round((data.visibility || 10000) / 1000),
        pressure: data.main.pressure,
        feelsLike: Math.round(data.main.feels_like),
      },
      raw: data,
    }

    return NextResponse.json(processedData)
  } catch (error) {
    console.error("Weather API error:", error)
    const mockData = {
      location: {
        name: "Demo Location",
        country: "IN",
      },
      current: {
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        condition: "Clear",
        description: "clear sky",
        icon: "01d",
        visibility: 10,
        pressure: 1013,
        feelsLike: 32,
      },
      raw: {
        weather: [{ main: "Clear", description: "clear sky" }],
        main: { temp: 28, humidity: 65, pressure: 1013 },
        wind: { speed: 3.3 },
      },
    }
    return NextResponse.json(mockData)
  }
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Mic, Upload, Send } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

interface KrishiMitraChatbotProps {
  disabled: boolean
}

export function KrishiMitraChatbot({ disabled }: KrishiMitraChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm KrishiMitra – your farming companion 🌱. I can help you with crop diseases, farming advice, and answer your agricultural questions. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")
  const [isListening, setIsListening] = useState(false)

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")

    // Mock bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)
  }

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    if (input.includes("disease") || input.includes("pest")) {
      return "I can help identify crop diseases! Please upload an image of the affected plant, and I'll analyze it to provide solutions and preventive measures."
    }

    if (input.includes("fertilizer") || input.includes("nutrient")) {
      return "For optimal crop nutrition, I recommend soil testing first. Based on your crop type and soil conditions, I can suggest the right fertilizer combination and application schedule."
    }

    if (input.includes("weather") || input.includes("rain")) {
      return "Weather plays a crucial role in farming. I can provide weather-based farming advice, including when to plant, irrigate, or harvest based on current and forecasted conditions."
    }

    return "Thank you for your question! I'm here to help with all your farming needs. You can ask me about crop diseases, fertilizers, weather advice, or upload images for plant disease detection."
  }

  const handleVoiceInput = () => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = "en-US"

      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputText(transcript)
      }

      recognition.start()
    }
  }

  const handleImageUpload = () => {
    // Mock image upload functionality
    const mockAnalysis: Message = {
      id: Date.now().toString(),
      text: "Image uploaded successfully! Based on the analysis, I can see signs of leaf blight. Here are the recommended solutions:\n\n1. Apply copper-based fungicide\n2. Improve air circulation around plants\n3. Avoid overhead watering\n4. Remove affected leaves immediately\n\nPrevention: Use disease-resistant varieties and maintain proper plant spacing.",
      sender: "bot",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, mockAnalysis])
  }

  return (
    <Card className={`h-fit ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          <CardTitle>KrishiMitra Chatbot</CardTitle>
        </div>
        <CardDescription>Your AI farming companion for expert advice</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-64 w-full border rounded-lg p-3">
          <div className="space-y-3">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-2 rounded-lg text-sm ${
                    message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex space-x-2">
          <Input
            placeholder="Ask me anything about farming..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            disabled={disabled}
          />
          <Button variant="outline" size="icon" onClick={handleVoiceInput} disabled={disabled || isListening}>
            <Mic className={`h-4 w-4 ${isListening ? "animate-pulse text-red-500" : ""}`} />
          </Button>
          <Button variant="outline" size="icon" onClick={handleImageUpload} disabled={disabled}>
            <Upload className="h-4 w-4" />
          </Button>
          <Button onClick={handleSendMessage} disabled={disabled || !inputText.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

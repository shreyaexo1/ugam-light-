"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, ArrowRight, Bot, Zap } from "lucide-react"
import Link from "next/link"

interface EnhancedChatbotProps {
  disabled: boolean
}

export function EnhancedChatbot({ disabled }: EnhancedChatbotProps) {
  return (
    <Card
      className={`h-full flex flex-col ${disabled ? "opacity-50 pointer-events-none" : ""} hover:shadow-lg transition-shadow border-blue-200 dark:border-blue-700`}
    >
      <CardHeader className="pb-2 px-3 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <MessageCircle className="h-4 w-4 text-blue-600 dark:text-blue-300" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold text-blue-800 dark:text-blue-50">KrishiMitra AI</CardTitle>
              <CardDescription className="text-xs text-blue-600 dark:text-blue-300">Smart assistant</CardDescription>
            </div>
          </div>
          <Bot className="h-3 w-3 text-blue-600 dark:text-blue-300" />
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between px-3 pb-3">
        <div className="space-y-2">
          <div className="text-center py-1">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Zap className="h-3 w-3 text-blue-600 dark:text-blue-300" />
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">24/7</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">AI assistance</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center space-x-2 p-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-md">
              <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-300 rounded-full flex-shrink-0"></div>
              <span className="text-xs font-medium text-blue-800 dark:text-blue-50">Disease detection</span>
            </div>
            <div className="flex items-center space-x-2 p-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-md">
              <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-300 rounded-full flex-shrink-0"></div>
              <span className="text-xs font-medium text-blue-800 dark:text-blue-50">Weather advice</span>
            </div>
          </div>
        </div>

        <Link href="/krishimitra" className="w-full mt-2">
          <div className="flex items-center justify-center space-x-2 p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-lg transition-all duration-200">
            <span className="text-xs font-semibold">Start Chat</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, User, Wheat, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useTheme } from "next-themes"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()

  const toggleMenu = () => setIsOpen(!isOpen)

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <nav className="bg-green-700 dark:bg-gray-800 text-white shadow-lg sticky top-0 z-50 border-b border-green-600 dark:border-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="flex items-center justify-center w-10 h-10 bg-green-600 dark:bg-gray-700 rounded-full">
              <Wheat className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Ugam</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors">
              Home
            </Link>
            <Link href="/market" className="text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors">
              Market
            </Link>
            <Link
              href="/history"
              className="text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors"
            >
              History
            </Link>
            <Link href="/about" className="text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors">
              About
            </Link>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="text-white hover:bg-green-600 dark:hover:bg-gray-700 border border-green-500 dark:border-gray-600 transition-all duration-200"
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-yellow-300" />
              ) : (
                <Moon className="h-4 w-4 text-blue-200" />
              )}
            </Button>

            {user ? (
              <Link
                href="/profile"
                className="flex items-center space-x-1 text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors"
              >
                <User className="h-4 w-4" />
                <span>{user.name}</span>
              </Link>
            ) : (
              <Link href="/auth" className="text-white hover:text-green-200 dark:hover:text-gray-300 transition-colors">
                Login
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="text-white hover:text-green-200 dark:hover:text-gray-300"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-green-800 dark:bg-gray-700 border-t border-green-600 dark:border-gray-600">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/market"
                className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Market
              </Link>
              <Link
                href="/history"
                className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                History
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>

              <button
                onClick={toggleTheme}
                className="flex items-center space-x-2 w-full text-left px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 text-yellow-300" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-blue-200" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              {user ? (
                <Link
                  href="/profile"
                  className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
              ) : (
                <Link
                  href="/auth"
                  className="block px-3 py-2 text-white hover:bg-green-600 dark:hover:bg-gray-600 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface UserProfile {
  name: string
  phone: string
  email: string
  gender: string
  joinedDate: Date
}

interface AuthContextType {
  user: UserProfile | null
  login: (userData: Omit<UserProfile, "joinedDate">) => void
  logout: () => void
  updateProfile: (userData: Partial<UserProfile>) => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)

  useEffect(() => {
    // Load user data from localStorage on mount
    const savedUser = localStorage.getItem("ugam_user")
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser({
          ...userData,
          joinedDate: new Date(userData.joinedDate),
        })
      } catch (error) {
        console.error("Error loading user data:", error)
        localStorage.removeItem("ugam_user")
      }
    }
  }, [])

  const login = (userData: Omit<UserProfile, "joinedDate">) => {
    const newUser: UserProfile = {
      ...userData,
      joinedDate: new Date(),
    }
    setUser(newUser)
    localStorage.setItem("ugam_user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("ugam_user")
    localStorage.removeItem("locationGranted")
  }

  const updateProfile = (userData: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem("ugam_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

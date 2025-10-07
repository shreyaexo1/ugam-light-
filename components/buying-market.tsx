"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, MapPin, Calendar, Users } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface BuyingRequirement {
  id: string
  cropName: string
  quantity: number
  unit: string
  maxPrice: number
  description: string
  location: string
  deadline: Date
  postedDate: Date
  applications: Application[]
  status: "open" | "closed" | "fulfilled"
}

interface Application {
  id: string
  farmerName: string
  quantity: number
  pricePerUnit: number
  location: string
  applicationDate: Date
  status: "pending" | "selected" | "rejected"
}

interface CropListing {
  id: string
  cropName: string
  quantity: number
  unit: string
  location: string
  currentBid: number
  description: string
  status: "active" | "inactive"
}

const mockRequirements: BuyingRequirement[] = [
  {
    id: "1",
    cropName: "Rice",
    quantity: 200,
    unit: "quintal",
    maxPrice: 2800,
    description: "Looking for premium quality basmati rice for export",
    location: "Delhi",
    deadline: new Date("2025-02-15"),
    postedDate: new Date("2025-01-10"),
    applications: [
      {
        id: "1",
        farmerName: "Rajesh Kumar",
        quantity: 150,
        pricePerUnit: 2750,
        location: "Punjab",
        applicationDate: new Date(),
        status: "pending",
      },
      {
        id: "2",
        farmerName: "Suresh Patel",
        quantity: 100,
        pricePerUnit: 2700,
        location: "Haryana",
        applicationDate: new Date(),
        status: "pending",
      },
    ],
    status: "open",
  },
  {
    id: "2",
    cropName: "Wheat",
    quantity: 100,
    unit: "quintal",
    maxPrice: 2500,
    description: "High-quality wheat needed for flour mill",
    location: "Mumbai",
    deadline: new Date("2025-02-20"),
    postedDate: new Date("2025-01-12"),
    applications: [
      {
        id: "3",
        farmerName: "Amit Singh",
        quantity: 80,
        pricePerUnit: 2400,
        location: "Madhya Pradesh",
        applicationDate: new Date(),
        status: "pending",
      },
    ],
    status: "open",
  },
]

const mockListings: CropListing[] = [
  {
    id: "1",
    cropName: "Rice",
    quantity: 150,
    unit: "quintal",
    location: "Punjab",
    currentBid: 2750,
    description: "High-quality rice available for sale",
    status: "active",
  },
  {
    id: "2",
    cropName: "Wheat",
    quantity: 80,
    unit: "quintal",
    location: "Madhya Pradesh",
    currentBid: 2400,
    description: "Fresh wheat crop ready for delivery",
    status: "active",
  },
]

export function BuyingMarket() {
  const { isAuthenticated } = useAuth()
  const [requirements, setRequirements] = useState<BuyingRequirement[]>(mockRequirements)
  const [isAddRequirementOpen, setIsAddRequirementOpen] = useState(false)
  const [selectedRequirement, setSelectedRequirement] = useState<BuyingRequirement | null>(null)
  const [newRequirement, setNewRequirement] = useState({
    cropName: "",
    quantity: "",
    unit: "quintal",
    maxPrice: "",
    description: "",
    location: "",
    deadline: "",
  })

  const handleAddRequirement = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) return

    const requirement: BuyingRequirement = {
      id: Date.now().toString(),
      cropName: newRequirement.cropName,
      quantity: Number.parseInt(newRequirement.quantity),
      unit: newRequirement.unit,
      maxPrice: Number.parseInt(newRequirement.maxPrice),
      description: newRequirement.description,
      location: newRequirement.location,
      deadline: new Date(newRequirement.deadline),
      postedDate: new Date(),
      applications: [],
      status: "open",
    }

    setRequirements([requirement, ...requirements])
    setNewRequirement({
      cropName: "",
      quantity: "",
      unit: "quintal",
      maxPrice: "",
      description: "",
      location: "",
      deadline: "",
    })
    setIsAddRequirementOpen(false)
  }

  const handleSelectFarmer = (requirementId: string, applicationId: string) => {
    setRequirements(
      requirements.map((req) => {
        if (req.id === requirementId) {
          return {
            ...req,
            status: "fulfilled" as const,
            applications: req.applications.map((app) => ({
              ...app,
              status: app.id === applicationId ? ("selected" as const) : ("rejected" as const),
            })),
          }
        }
        return req
      }),
    )
  }

  const handleBidOnListing = (listingId: string) => {
    // Mock bidding functionality - in real app would submit bid
    alert("Bid submitted successfully! The farmer will be notified.")
  }

  return (
    <div className="space-y-6">
      {/* Header with Add Requirement Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Crop Requirements</h2>
          <p className="text-muted-foreground">Post your crop requirements and connect with farmers</p>
        </div>
        <Dialog open={isAddRequirementOpen} onOpenChange={setIsAddRequirementOpen}>
          <DialogTrigger asChild>
            <Button disabled={!isAuthenticated}>
              <Plus className="h-4 w-4 mr-2" />
              Post Requirement
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Post Crop Requirement</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddRequirement} className="space-y-4">
              <div>
                <Label htmlFor="req-crop-name">Crop Name</Label>
                <Select
                  value={newRequirement.cropName}
                  onValueChange={(value) => setNewRequirement({ ...newRequirement, cropName: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Rice">Rice</SelectItem>
                    <SelectItem value="Wheat">Wheat</SelectItem>
                    <SelectItem value="Maize">Maize</SelectItem>
                    <SelectItem value="Cotton">Cotton</SelectItem>
                    <SelectItem value="Sugarcane">Sugarcane</SelectItem>
                    <SelectItem value="Soybean">Soybean</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="req-quantity">Quantity Needed</Label>
                  <Input
                    id="req-quantity"
                    type="number"
                    value={newRequirement.quantity}
                    onChange={(e) => setNewRequirement({ ...newRequirement, quantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="req-unit">Unit</Label>
                  <Select
                    value={newRequirement.unit}
                    onValueChange={(value) => setNewRequirement({ ...newRequirement, unit: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quintal">Quintal</SelectItem>
                      <SelectItem value="kg">Kilogram</SelectItem>
                      <SelectItem value="ton">Ton</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="req-max-price">Maximum Price (₹ per {newRequirement.unit})</Label>
                <Input
                  id="req-max-price"
                  type="number"
                  value={newRequirement.maxPrice}
                  onChange={(e) => setNewRequirement({ ...newRequirement, maxPrice: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="req-location">Delivery Location</Label>
                <Input
                  id="req-location"
                  value={newRequirement.location}
                  onChange={(e) => setNewRequirement({ ...newRequirement, location: e.target.value })}
                  placeholder="City, State"
                  required
                />
              </div>
              <div>
                <Label htmlFor="req-deadline">Required By</Label>
                <Input
                  id="req-deadline"
                  type="date"
                  value={newRequirement.deadline}
                  onChange={(e) => setNewRequirement({ ...newRequirement, deadline: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="req-description">Additional Requirements</Label>
                <Textarea
                  id="req-description"
                  value={newRequirement.description}
                  onChange={(e) => setNewRequirement({ ...newRequirement, description: e.target.value })}
                  placeholder="Quality specifications, packaging requirements, etc."
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Post Requirement
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {!isAuthenticated && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <p className="text-center text-orange-800">Please login to post requirements and view applications.</p>
          </CardContent>
        </Card>
      )}

      {/* Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requirements.map((requirement) => (
          <Card key={requirement.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{requirement.cropName}</CardTitle>
                  <CardDescription>
                    {requirement.quantity} {requirement.unit} needed
                  </CardDescription>
                </div>
                <Badge
                  className={`${
                    requirement.status === "open"
                      ? "bg-green-500"
                      : requirement.status === "fulfilled"
                        ? "bg-blue-500"
                        : "bg-gray-500"
                  }`}
                >
                  {requirement.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{requirement.description}</p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{requirement.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>By {requirement.deadline.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3" />
                    <span>{requirement.applications.length} applications</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Max Price</p>
                  <p className="text-lg font-semibold text-primary">₹{requirement.maxPrice}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedRequirement(requirement)}
                  disabled={requirement.applications.length === 0}
                >
                  View Applications
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Available Crop Listings for Bidding */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Available Crop Listings</h2>
        <p className="text-muted-foreground mb-6">Browse and bid on crops posted by farmers</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockListings.map((listing) => (
            <Card key={listing.id} className="overflow-hidden">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <span>Crop Image</span>
                </div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{listing.cropName}</CardTitle>
                    <CardDescription>
                      {listing.quantity} {listing.unit} • {listing.location}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Current Bid</p>
                    <p className="text-lg font-semibold text-primary">₹{listing.currentBid}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{listing.description}</p>
                <Button
                  className="w-full"
                  onClick={() => handleBidOnListing(listing.id)}
                  disabled={!isAuthenticated || listing.status !== "active"}
                >
                  Place Bid
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Applications Dialog */}
      <Dialog open={!!selectedRequirement} onOpenChange={() => setSelectedRequirement(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Applications for {selectedRequirement?.cropName}</DialogTitle>
          </DialogHeader>
          {selectedRequirement && (
            <div className="space-y-4">
              {selectedRequirement.applications.map((application) => (
                <div key={application.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium">{application.farmerName}</p>
                      <p className="text-sm text-muted-foreground">{application.location}</p>
                    </div>
                    <Badge
                      variant={
                        application.status === "selected"
                          ? "default"
                          : application.status === "rejected"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {application.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-muted-foreground">Quantity: </span>
                      <span>
                        {application.quantity} {selectedRequirement.unit}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Price: </span>
                      <span>
                        ₹{application.pricePerUnit}/{selectedRequirement.unit}
                      </span>
                    </div>
                  </div>
                  {application.status === "pending" && selectedRequirement.status === "open" && (
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => handleSelectFarmer(selectedRequirement.id, application.id)}
                    >
                      Select This Farmer
                    </Button>
                  )}
                </div>
              ))}
              {selectedRequirement.applications.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No applications received yet</p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

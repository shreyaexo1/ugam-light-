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
import { Plus, Upload, Eye, TrendingUp } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface CropListing {
  id: string
  cropName: string
  quantity: number
  unit: string
  startingBid: number
  currentBid: number
  description: string
  location: string
  imageUrl: string
  postedDate: Date
  bids: Bid[]
  status: "active" | "sold" | "expired"
}

interface Bid {
  id: string
  bidderName: string
  amount: number
  bidDate: Date
  status: "pending" | "accepted" | "rejected"
}

const mockListings: CropListing[] = [
  {
    id: "1",
    cropName: "Rice",
    quantity: 100,
    unit: "quintal",
    startingBid: 2500,
    currentBid: 2750,
    description: "Premium quality basmati rice, freshly harvested",
    location: "Punjab",
    imageUrl: "/rice-crop.jpg",
    postedDate: new Date("2025-01-15"),
    bids: [
      { id: "1", bidderName: "ABC Traders", amount: 2750, bidDate: new Date(), status: "pending" },
      { id: "2", bidderName: "XYZ Wholesale", amount: 2600, bidDate: new Date(), status: "pending" },
    ],
    status: "active",
  },
  {
    id: "2",
    cropName: "Wheat",
    quantity: 50,
    unit: "quintal",
    startingBid: 2200,
    currentBid: 2400,
    description: "High-quality wheat suitable for flour production",
    location: "Haryana",
    imageUrl: "/wheat-crop.jpg",
    postedDate: new Date("2025-01-14"),
    bids: [{ id: "3", bidderName: "PQR Mills", amount: 2400, bidDate: new Date(), status: "pending" }],
    status: "active",
  },
]

export function SellingMarket() {
  const { isAuthenticated } = useAuth()
  const [listings, setListings] = useState<CropListing[]>(mockListings)
  const [isAddListingOpen, setIsAddListingOpen] = useState(false)
  const [selectedListing, setSelectedListing] = useState<CropListing | null>(null)
  const [newListing, setNewListing] = useState({
    cropName: "",
    quantity: "",
    unit: "quintal",
    startingBid: "",
    description: "",
    location: "",
  })

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) return

    const listing: CropListing = {
      id: Date.now().toString(),
      cropName: newListing.cropName,
      quantity: Number.parseInt(newListing.quantity),
      unit: newListing.unit,
      startingBid: Number.parseInt(newListing.startingBid),
      currentBid: Number.parseInt(newListing.startingBid),
      description: newListing.description,
      location: newListing.location,
      imageUrl: "/placeholder-crop.jpg",
      postedDate: new Date(),
      bids: [],
      status: "active",
    }

    setListings([listing, ...listings])
    setNewListing({
      cropName: "",
      quantity: "",
      unit: "quintal",
      startingBid: "",
      description: "",
      location: "",
    })
    setIsAddListingOpen(false)
  }

  const handleAcceptBid = (listingId: string, bidId: string) => {
    setListings(
      listings.map((listing) => {
        if (listing.id === listingId) {
          return {
            ...listing,
            status: "sold" as const,
            bids: listing.bids.map((bid) => ({
              ...bid,
              status: bid.id === bidId ? ("accepted" as const) : ("rejected" as const),
            })),
          }
        }
        return listing
      }),
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Add Listing Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Your Crop Listings</h2>
          <p className="text-muted-foreground">Post your crops and receive bids from verified wholesalers</p>
        </div>
        <Dialog open={isAddListingOpen} onOpenChange={setIsAddListingOpen}>
          <DialogTrigger asChild>
            <Button disabled={!isAuthenticated}>
              <Plus className="h-4 w-4 mr-2" />
              Add Listing
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Crop Listing</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddListing} className="space-y-4">
              <div>
                <Label htmlFor="crop-name">Crop Name</Label>
                <Select
                  value={newListing.cropName}
                  onValueChange={(value) => setNewListing({ ...newListing, cropName: value })}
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
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={newListing.quantity}
                    onChange={(e) => setNewListing({ ...newListing, quantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Select
                    value={newListing.unit}
                    onValueChange={(value) => setNewListing({ ...newListing, unit: value })}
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
                <Label htmlFor="starting-bid">Starting Bid (₹)</Label>
                <Input
                  id="starting-bid"
                  type="number"
                  value={newListing.startingBid}
                  onChange={(e) => setNewListing({ ...newListing, startingBid: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={newListing.location}
                  onChange={(e) => setNewListing({ ...newListing, location: e.target.value })}
                  placeholder="City, State"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newListing.description}
                  onChange={(e) => setNewListing({ ...newListing, description: e.target.value })}
                  placeholder="Describe your crop quality, harvest date, etc."
                  required
                />
              </div>
              <div>
                <Label>Crop Images</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click to upload crop images</p>
                </div>
              </div>
              <Button type="submit" className="w-full">
                Post Listing
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {!isAuthenticated && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <p className="text-center text-orange-800">Please login to post crop listings and manage bids.</p>
          </CardContent>
        </Card>
      )}

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <Card key={listing.id} className="overflow-hidden">
            <div className="aspect-video bg-muted relative">
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <span>Crop Image</span>
              </div>
              <Badge
                className={`absolute top-2 right-2 ${listing.status === "active" ? "bg-green-500" : "bg-gray-500"}`}
              >
                {listing.status}
              </Badge>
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
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span>{listing.bids.length} bids</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedListing(listing)}
                  disabled={listing.bids.length === 0}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Bids
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bids Dialog */}
      <Dialog open={!!selectedListing} onOpenChange={() => setSelectedListing(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Bids for {selectedListing?.cropName}</DialogTitle>
          </DialogHeader>
          {selectedListing && (
            <div className="space-y-4">
              {selectedListing.bids.map((bid) => (
                <div key={bid.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{bid.bidderName}</p>
                    <p className="text-sm text-muted-foreground">
                      Bid: ₹{bid.amount} • {bid.bidDate.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        bid.status === "accepted" ? "default" : bid.status === "rejected" ? "destructive" : "secondary"
                      }
                    >
                      {bid.status}
                    </Badge>
                    {bid.status === "pending" && selectedListing.status === "active" && (
                      <Button size="sm" onClick={() => handleAcceptBid(selectedListing.id, bid.id)}>
                        Accept
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {selectedListing.bids.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No bids received yet</p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

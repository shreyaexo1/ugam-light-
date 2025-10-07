"use client"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SellingMarket } from "@/components/selling-market"
import { BuyingMarket } from "@/components/buying-market"
import { ShoppingCart, Store } from "lucide-react"

export default function MarketPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="container px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Agricultural Marketplace</h1>
            <p className="text-muted-foreground">Connect farmers with wholesalers for fair and transparent trading</p>
          </div>

          <Tabs defaultValue="selling" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="selling" className="flex items-center space-x-2">
                <Store className="h-4 w-4" />
                <span>Selling (Farmers)</span>
              </TabsTrigger>
              <TabsTrigger value="buying" className="flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Buying (Wholesalers)</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="selling">
              <SellingMarket />
            </TabsContent>

            <TabsContent value="buying">
              <BuyingMarket />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}

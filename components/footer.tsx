import Link from "next/link"
import { Wheat, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-full">
                <Wheat className="h-5 w-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Ugam</span>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Smart Crop Advisory System empowering farmers with AI-driven insights for sustainable agriculture.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors">
                Home
              </Link>
              <Link
                href="/market"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                Market Prices
              </Link>
              <Link
                href="/about"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/history"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                Farming History
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <div className="space-y-2">
              <Link
                href="/crop-recommendations"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                Crop Recommendations
              </Link>
              <Link
                href="/weather"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                Weather Alerts
              </Link>
              <Link
                href="/krishimitra"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                KrishiMitra AI
              </Link>
              <Link
                href="/profile"
                className="block text-sm text-secondary-foreground/80 hover:text-accent transition-colors"
              >
                Profile
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-secondary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>info@ugam.gov.in</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-secondary-foreground/80">
                <Phone className="h-4 w-4" />
                <span>+91 1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-secondary-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>Ministry of Agriculture, New Delhi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-6 text-center">
          <p className="text-sm text-secondary-foreground/60">
            © 2025 Ugam - Government of India. All rights reserved. | Developed for farmers by farmers.
          </p>
        </div>
      </div>
    </footer>
  )
}

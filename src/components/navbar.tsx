
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Package, CreditCard, HelpCircle, Menu } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const links = [
  { name: "Home", href: "https://home.federalapex.shop", icon: LayoutDashboard },
  { name: "Products", href: "https://products.federalapex.shop", icon: Package },
  { name: "Pricing", href: "https://pricing.federalapex.shop", icon: CreditCard },
  { name: "Support", href: "https://support.federalapex.shop", icon: HelpCircle },
]

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <span className="text-xl font-bold">F</span>
            </div>
            <span className="text-xl font-headline font-bold text-foreground">
              FederalApex <span className="text-primary">Workspace</span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild variant="default" className="rounded-full px-6">
            <Link href="https://free.federalapex.shop">Free Access</Link>
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl mt-2">
              {links.map((link) => (
                <DropdownMenuItem key={link.name} asChild>
                  <Link href={link.href} className="flex items-center gap-2">
                    <link.icon className="h-4 w-4" />
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <Link href="https://free.federalapex.shop" className="font-bold text-primary">
                  Free Access
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}

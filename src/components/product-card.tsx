"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface ProductLink {
  label: string
  url: string
  badge?: string
}

interface ProductCardProps {
  title: string
  description: string
  icon: LucideIcon
  launchUrl?: string
  links?: ProductLink[]
  color: string
}

export function ProductCard({ title, description, icon: Icon, launchUrl, links, color }: ProductCardProps) {
  const displayLinks = links || (launchUrl ? [{ label: "Launch App", url: launchUrl }] : [])

  return (
    <Card className="group relative overflow-hidden rounded-2xl border-none shadow-md transition-all hover:shadow-xl hover:-translate-y-1 bg-card">
      <div className={`absolute top-0 left-0 w-full h-1`} style={{ backgroundColor: color }}></div>
      <CardHeader className="pb-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground mb-4">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl font-headline font-semibold group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed text-muted-foreground pt-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4 flex flex-col gap-4">
        {displayLinks.map((link, idx) => (
          <div key={idx} className="relative">
            {link.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 bg-accent text-accent-foreground text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm whitespace-nowrap">
                {link.badge}
              </div>
            )}
            <Button 
              asChild 
              variant="secondary" 
              className="w-full rounded-xl font-medium transition-all group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <Link href={link.url}>{link.label}</Link>
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

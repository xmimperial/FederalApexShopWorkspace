
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface ProductCardProps {
  title: string
  description: string
  icon: LucideIcon
  launchUrl: string
  color: string
}

export function ProductCard({ title, description, icon: Icon, launchUrl, color }: ProductCardProps) {
  return (
    <Card className="group relative overflow-hidden rounded-2xl border-none shadow-md transition-all hover:shadow-xl hover:-translate-y-1 bg-card">
      <div className={`absolute top-0 left-0 w-full h-1 bg-${color}`} style={{ backgroundColor: color }}></div>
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
      <CardContent className="pt-4">
        <Button asChild variant="secondary" className="w-full rounded-xl font-medium transition-all group-hover:bg-primary group-hover:text-primary-foreground">
          <Link href={launchUrl}>Launch App</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

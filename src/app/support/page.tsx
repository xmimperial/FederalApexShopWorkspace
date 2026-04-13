
"use client"

import { Navbar } from "@/components/navbar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Book, MessageSquare, Phone, Mail } from "lucide-react"
import Link from "next/link"

const helpCategories = [
  { title: "Getting Started", icon: Book, count: 12 },
  { title: "Account & Billing", icon: MessageSquare, count: 8 },
  { title: "App Documents", icon: Book, count: 15 },
  { title: "Security & Privacy", icon: Book, count: 10 },
  { title: "Team Management", icon: Book, count: 7 },
  { title: "API & Integrations", icon: Book, count: 9 },
]

export default function SupportPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-primary py-24 text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h1 className="text-4xl lg:text-5xl font-headline font-bold mb-8">How can we help you today?</h1>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input 
                className="h-14 pl-12 pr-4 rounded-full text-foreground bg-background border-none shadow-xl text-lg" 
                placeholder="Search help articles..."
              />
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((cat) => (
              <Card key={cat.title} className="rounded-2xl border-none shadow-md hover:shadow-lg transition-shadow bg-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-2">
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{cat.count} articles in this category</p>
                  <Button variant="link" className="p-0 h-auto text-primary" asChild>
                    <Link href={`https://support.federalapex.shop/category/${cat.title.toLowerCase().replace(/ /g, '-')}`}>
                      Browse category
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="py-20 bg-muted/30 border-t">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-headline font-bold">Still need help?</h2>
              <p className="text-muted-foreground pt-2">Our team is available through multiple channels.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-card p-8 rounded-2xl shadow-sm border text-center space-y-4">
                <Mail className="mx-auto h-10 w-10 text-primary" />
                <h3 className="font-bold">Email Support</h3>
                <p className="text-sm text-muted-foreground">Expect a response within 24 hours.</p>
                <Button variant="outline" className="rounded-full w-full" asChild>
                  <Link href="https://support.federalapex.shop/email">Send Email</Link>
                </Button>
              </div>
              <div className="bg-card p-8 rounded-2xl shadow-sm border text-center space-y-4">
                <MessageSquare className="mx-auto h-10 w-10 text-primary" />
                <h3 className="font-bold">Live Chat</h3>
                <p className="text-sm text-muted-foreground">Available Mon-Fri, 9am - 5pm EST.</p>
                <Button variant="outline" className="rounded-full w-full" asChild>
                  <Link href="https://support.federalapex.shop/chat">Start Chat</Link>
                </Button>
              </div>
              <div className="bg-card p-8 rounded-2xl shadow-sm border text-center space-y-4">
                <Phone className="mx-auto h-10 w-10 text-primary" />
                <h3 className="font-bold">Phone Support</h3>
                <p className="text-sm text-muted-foreground">For Enterprise customers only.</p>
                <Button variant="outline" className="rounded-full w-full" asChild>
                  <Link href="https://support.federalapex.shop/phone">Call Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

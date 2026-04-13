
"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for individuals and side projects.",
    features: [
      "Access to all 6 core apps",
      "5GB Cloud storage",
      "Standard support",
      "Real-time collaboration",
      "FederalApex AI Assistant (Limited)"
    ],
    cta: "Get Started Free",
    href: "https://free.federalapex.shop",
    highlight: false
  },
  {
    name: "Professional",
    price: "$12",
    description: "Best for small teams and growing businesses.",
    features: [
      "Everything in Starter",
      "100GB Cloud storage",
      "Priority email support",
      "Advanced file sharing controls",
      "Full FederalApex AI suite",
      "Custom domains"
    ],
    cta: "Start Free Trial",
    href: "https://pro.federalapex.shop",
    highlight: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations.",
    features: [
      "Everything in Professional",
      "Unlimited Cloud storage",
      "24/7 Phone & dedicated support",
      "Advanced admin controls",
      "Single Sign-On (SSO)",
      "Audit logs & data protection"
    ],
    cta: "Contact Sales",
    href: "https://enterprise.federalapex.shop",
    highlight: false
  }
]

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h1 className="text-4xl lg:text-5xl font-headline font-bold">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">
              Choose the plan that fits your organizational needs. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`flex flex-col rounded-3xl overflow-hidden border-none shadow-lg transition-transform hover:-translate-y-2 ${plan.highlight ? 'ring-2 ring-primary relative z-10' : ''}`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-bl-xl">
                    Most Popular
                  </div>
                )}
                <CardHeader className="p-8">
                  <CardTitle className="text-2xl font-headline font-bold">{plan.name}</CardTitle>
                  <CardDescription className="pt-2">{plan.description}</CardDescription>
                  <div className="pt-6">
                    <span className="text-5xl font-headline font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-muted-foreground">/mo per user</span>}
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-grow">
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-8">
                  <Button asChild variant={plan.highlight ? 'default' : 'outline'} className="w-full rounded-full h-12 text-lg">
                    <Link href={plan.href}>{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

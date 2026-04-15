
"use client"

import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { AIAssistant } from "@/components/ai-assistant"
import { 
  FileText, 
  BarChart3, 
  Presentation, 
  Mail, 
  StickyNote, 
  Video, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Users2,
  Box,
  Code2
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const products = [
  {
    title: "Documents",
    description: "Create, edit, and collaborate on rich text documents in the cloud with real-time editing.",
    icon: FileText,
    launchUrl: "https://docs.federalapex.shop",
    color: "#2273C3"
  },
  {
    title: "Spreadsheets",
    description: "Powerful data management with advanced formulas, dynamic charts, and analysis tools.",
    icon: BarChart3,
    launchUrl: "https://sheets.federalapex.shop",
    color: "#107C10"
  },
  {
    title: "Presentations",
    description: "Build stunning slide decks with professional templates and collaborative features.",
    icon: Presentation,
    launchUrl: "https://slides.federalapex.shop",
    color: "#C43E1C"
  },
  {
    title: "Mail",
    description: "Manage your professional inbox with a sleek, intelligent email client and smart filtering.",
    icon: Mail,
    launchUrl: "https://mail.federalapex.shop",
    color: "#9952E0"
  },
  {
    title: "Notes",
    description: "Capture ideas, create to-do lists, and organize notebooks in one secure location.",
    icon: StickyNote,
    launchUrl: "https://notes.federalapex.shop",
    color: "#FFB900"
  },
  {
    title: "Meetings & Chat",
    description: "HD video conferencing, team messaging, and a central collaboration hub for teams.",
    icon: Video,
    launchUrl: "https://meet.federalapex.shop",
    color: "#0078D4"
  },
  {
    title: "OrbitRender Universal 3D Viewer",
    description: "Visualize complex 3D models and CAD designs directly in your browser with high-performance rendering.",
    icon: Box,
    launchUrl: "https://orbit.federalapex.shop",
    color: "#F25022"
  },
  {
    title: "CodeSandbox Live",
    description: "Cloud-based IDE for rapid prototyping, real-time pair programming, and instant deployment.",
    icon: Code2,
    launchUrl: "https://code.federalapex.shop",
    color: "#7FBA00"
  }
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary/5 py-20 lg:py-32">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 max-w-2xl">
                <div className="inline-flex items-center rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  New: FederalApex AI Assistant is now live
                </div>
                <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-[1.1]">
                  Your Complete <span className="text-primary">Cloud Workspace</span> Solution
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Experience seamless collaboration with FederalApex. A unified suite of productivity tools designed for the modern enterprise.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg">
                    <Link href="https://free.federalapex.shop">Get Started Free</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg bg-background">
                    <Link href="https://products.federalapex.shop">View Products</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-accent/20 blur-2xl"></div>
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border bg-card">
                  <Image 
                    src="https://picsum.photos/seed/workspace1/1200/600"
                    alt="FederalApex Workspace Interface"
                    fill
                    className="object-cover"
                    data-ai-hint="modern office"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-24 container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold">The Productivity Suite</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to create, communicate, and collaborate efficiently from anywhere in the world.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </section>

        {/* AI Integration Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Intelligence Infused
                </div>
                <h2 className="text-4xl lg:text-5xl font-headline font-bold">Work Smarter with FederalApex AI</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our integrated AI assistant helps you craft better documents, summarize complex spreadsheets, and capture the essence of your meetings instantly.
                </p>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Zap className="h-3 w-3" />
                    </div>
                    <span>Instant summarization of long documents and notes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Zap className="h-3 w-3" />
                    </div>
                    <span>Grammar and style improvements for professional communication.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Zap className="h-3 w-3" />
                    </div>
                    <span>Smart templates and content generation across the suite.</span>
                  </li>
                </ul>
              </div>
              <div>
                <AIAssistant />
              </div>
            </div>
          </div>
        </section>

        {/* Features / Trust Section */}
        <section className="py-24 container mx-auto px-4">
           <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-bold">Enterprise Grade Security</h3>
                <p className="text-muted-foreground">Your data is protected by industry-leading encryption and compliance standards at every layer.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                  <Users2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-bold">Built for Collaboration</h3>
                <p className="text-muted-foreground">Real-time presence and multi-user editing across all applications ensure your team stays in sync.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-bold">Infinite Scalability</h3>
                <p className="text-muted-foreground">Whether you're a startup or a global corporation, FederalApex grows with your organization's needs.</p>
              </div>
           </div>
        </section>

        {/* Footer CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-4xl font-headline font-bold">Ready to modernize your workspace?</h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Join thousands of organizations already using FederalApex Workspace to drive innovation and productivity.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg">
                <Link href="https://free.federalapex.shop">Try Free Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-1 space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <span className="font-bold">F</span>
                </div>
                <span className="font-headline font-bold">FederalApex</span>
              </div>
              <p className="text-sm text-muted-foreground">The future of cloud productivity, delivered today.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="https://docs.federalapex.shop" className="hover:text-primary transition-colors">Documents</Link></li>
                <li><Link href="https://sheets.federalapex.shop" className="hover:text-primary transition-colors">Spreadsheets</Link></li>
                <li><Link href="https://slides.federalapex.shop" className="hover:text-primary transition-colors">Presentations</Link></li>
                <li><Link href="https://mail.federalapex.shop" className="hover:text-primary transition-colors">Email</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="https://about.federalapex.shop" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="https://careers.federalapex.shop" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="https://press.federalapex.shop" className="hover:text-primary transition-colors">Press</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="https://help.federalapex.shop" className="hover:text-primary transition-colors">Help Center</Link></li>
                <li><Link href="https://status.federalapex.shop" className="hover:text-primary transition-colors">System Status</Link></li>
                <li><Link href="https://contact.federalapex.shop" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="https://privacy.federalapex.shop" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="https://terms.federalapex.shop" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="https://security.federalapex.shop" className="hover:text-primary transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} FederalApex Workspace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

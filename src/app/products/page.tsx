"use client"

import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { 
  FileText, 
  BarChart3, 
  Presentation, 
  Mail, 
  StickyNote, 
  Video,
  Box,
  Code2
} from "lucide-react"

const products = [
  {
    title: "FederalApexDocument",
    description: "Documents: Create, edit, and collaborate on rich text documents in the cloud.",
    icon: FileText,
    launchUrl: "https://docs.federalapex.shop",
    color: "#2273C3"
  },
  {
    title: "FederalApexSpreadSheet",
    description: "Spreadsheets: Powerful data management with formulas, charts, and real-time collaboration.",
    icon: BarChart3,
    launchUrl: "https://sheets.federalapex.shop",
    color: "#107C10"
  },
  {
    title: "FederalApexPresent",
    description: "Presentations: Build stunning slide decks with professional templates.",
    icon: Presentation,
    launchUrl: "https://slides.federalapex.shop",
    color: "#C43E1C"
  },
  {
    title: "FederalApexMail",
    description: "Email: Manage your inbox with a sleek, intelligent email client.",
    icon: Mail,
    launchUrl: "https://mail.federalapex.shop",
    color: "#9952E0"
  },
  {
    title: "FederalApexNote",
    description: "Notes: Capture ideas, to-dos, and notebooks in one place.",
    icon: StickyNote,
    launchUrl: "https://notes.federalapex.shop",
    color: "#FFB900"
  },
  {
    title: "FederalApexChat",
    description: "Meetings & Chat: HD video meetings, team messaging, and collaboration hub.",
    icon: Video,
    launchUrl: "https://meet.federalapex.shop",
    color: "#0078D4"
  },
  {
    title: "OrbitRender Universal 3D Viewer",
    description: "High-performance 3D visualization for complex models and CAD designs directly in your browser.",
    icon: Box,
    links: [
      { label: "Launch App", url: "https://3d.federalapex.shop" },
      { label: "Launch App", url: "https://3dx.federalapex.shop", badge: "ModelVue | BETA" }
    ],
    color: "#F25022"
  },
  {
    title: "CodeSandbox Live",
    description: "Cloud-based collaborative IDE for real-time pair programming and instant prototyping.",
    icon: Code2,
    launchUrl: "https://code.federalapex.shop",
    color: "#7FBA00"
  }
]

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-20 container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold">Our Suite of Professional Tools</h1>
          <p className="text-xl text-muted-foreground">
            Empower your team with a unified ecosystem of applications designed for peak productivity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </main>
    </div>
  )
}

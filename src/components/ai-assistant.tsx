
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, FileText, Wand2, Loader2, Check, Copy } from "lucide-react"
import { improveDocumentText } from "@/ai/flows/improve-document-text-flow"
import { summarizeDocumentContent } from "@/ai/flows/summarize-document-content-flow"
import { useToast } from "@/hooks/use-toast"

export function AIAssistant() {
  const [text, setText] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleImprove = async () => {
    if (!text) return
    setLoading(true)
    try {
      const { improvedText } = await improveDocumentText({ text })
      setResult(improvedText)
      toast({ title: "Success", description: "Text improved successfully." })
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to improve text." })
    } finally {
      setLoading(false)
    }
  }

  const handleSummarize = async () => {
    if (!text) return
    setLoading(true)
    try {
      const { summary } = await summarizeDocumentContent({ documentContent: text })
      setResult(summary)
      toast({ title: "Success", description: "Content summarized successfully." })
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to summarize text." })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result)
    toast({ title: "Copied", description: "Result copied to clipboard." })
  }

  return (
    <Card className="rounded-2xl border-none shadow-lg bg-card overflow-hidden">
      <CardHeader className="bg-primary/5 border-b border-primary/10">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" />
          <CardTitle className="text-lg font-headline">FederalApex Smart Assistant</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Your Text</label>
          <Textarea 
            placeholder="Paste your document or note content here..."
            className="min-h-[150px] rounded-xl resize-none focus:ring-accent"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button 
            onClick={handleImprove} 
            disabled={loading || !text}
            className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Improve Text
          </Button>
          <Button 
            onClick={handleSummarize} 
            disabled={loading || !text}
            variant="outline"
            className="rounded-full"
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
            Summarize
          </Button>
        </div>

        {result && (
          <div className="mt-6 p-4 rounded-xl bg-muted/50 border animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Result</span>
              <Button variant="ghost" size="icon" onClick={copyToClipboard} className="h-8 w-8 rounded-full">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{result}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

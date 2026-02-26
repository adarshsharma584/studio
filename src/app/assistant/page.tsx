"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Sparkles, Loader2, Send, Scissors, ShoppingBag, Lightbulb } from "lucide-react"
import { aiGroomingAssistant, AIGroomingAssistantOutput } from "@/ai/flows/ai-grooming-assistant-flow"
import { motion, AnimatePresence } from "framer-motion"

export default function AssistantPage() {
  const [query, setQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AIGroomingAssistantOutput | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    
    setIsLoading(true)
    try {
      const response = await aiGroomingAssistant({ userQuery: query })
      setResult(response)
    } catch (error) {
      console.error("AI error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary mb-6">
          <Sparkles size={32} />
        </div>
        <h1 className="text-4xl font-bold font-headline mb-4">AI Grooming Assistant</h1>
        <p className="text-muted-foreground">
          Tell us about your preferences, skin type, or the occasion, and our AI will recommend the perfect routine and services.
        </p>
      </div>

      <Card className="bg-card border-none shadow-xl mb-12 overflow-hidden">
        <CardContent className="p-0">
          <form onSubmit={handleSubmit} className="flex flex-col">
            <Textarea 
              placeholder="Example: 'I have oily skin and a wedding coming up in 2 weeks. What routine do you recommend?'" 
              className="border-none focus-visible:ring-0 min-h-[150px] p-6 text-lg resize-none bg-transparent"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="p-4 bg-background/50 border-t flex justify-end">
              <Button 
                type="submit" 
                disabled={isLoading || !query.trim()}
                className="rounded-full px-8 h-12 font-semibold flex items-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                {isLoading ? "Consulting Stylists..." : "Get Advice"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <Card className="bg-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Lightbulb size={20} />
                  Grooming Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {result.groomingTips.map((tip, idx) => (
                    <li key={idx} className="text-sm leading-relaxed flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <ShoppingBag size={20} />
                  Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-6">
                  {result.productRecommendations.map((prod, idx) => (
                    <li key={idx}>
                      <h4 className="font-bold text-sm mb-1">{prod.name}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{prod.description}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Scissors size={20} />
                  Suggested Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-6">
                  {result.serviceSuggestions.map((serv, idx) => (
                    <li key={idx}>
                      <h4 className="font-bold text-sm mb-1">{serv.name}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-2">{serv.description}</p>
                      <Button variant="link" size="sm" className="p-0 h-auto text-primary">View Details</Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

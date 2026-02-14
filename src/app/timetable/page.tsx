"use client"

import { Navigation } from "@/components/Navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { timetableCreationAssistant } from "@/ai/flows/timetable-creation-assistant-flow"
import { Sparkles, Calendar as CalendarIcon, Loader2, Plus, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TimetablePage() {
  const [aiDescription, setAiDescription] = useState("")
  const [loadingAI, setLoadingAI] = useState(false)
  const { toast } = useToast()

  const handleAISubmit = async () => {
    if (!aiDescription.trim()) return
    setLoadingAI(true)
    try {
      const results = await timetableCreationAssistant({
        naturalLanguageDescription: aiDescription
      })
      toast({
        title: "Success!",
        description: `Identified ${results.length} schedule changes.`,
      })
      setAiDescription("")
      // In a real app, we would append these to our database/state
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not parse timetable instructions.",
        variant: "destructive"
      })
    } finally {
      setLoadingAI(false)
    }
  }

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  return (
    <div className="flex min-h-screen bg-background pb-20 md:pb-0">
      <Navigation />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary-foreground mb-1">
              Weekly Timetable
            </h1>
            <p className="text-muted-foreground">Manage your classes and schedule</p>
          </div>
          <Button className="rounded-full shadow-lg gap-2">
            <Plus className="w-4 h-4" /> Add Subject
          </Button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <Tabs defaultValue="Monday" className="w-full">
              <TabsList className="w-full justify-start overflow-x-auto bg-transparent p-0 h-auto gap-2 mb-6">
                {days.map(day => (
                  <TabsTrigger 
                    key={day} 
                    value={day}
                    className="data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2 rounded-xl border border-transparent hover:border-primary/20 transition-all"
                  >
                    {day.slice(0, 3)}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {days.map(day => (
                <TabsContent key={day} value={day} className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    <h3 className="font-headline font-bold text-lg">{day}'s Schedule</h3>
                  </div>
                  
                  <ScheduleList day={day} />
                </TabsContent>
              ))}
            </Tabs>
          </div>

          <aside className="space-y-6">
            <Card className="border-none shadow-xl bg-gradient-to-br from-secondary/30 to-background overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-lg">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI Smart Entry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  "Add Data Structures on Mon and Wed from 9 AM to 10 AM taught by Dr. Smith"
                </p>
                <Textarea 
                  placeholder="Describe your schedule changes..." 
                  className="bg-white/50 min-h-[120px]"
                  value={aiDescription}
                  onChange={(e) => setAiDescription(e.target.value)}
                />
                <Button 
                  onClick={handleAISubmit} 
                  disabled={loadingAI}
                  className="w-full bg-primary text-white hover:bg-primary/90"
                >
                  {loadingAI ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                  Update Schedule
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}

function ScheduleList({ day }: { day: string }) {
  // Logic to fetch day's schedule would go here
  return (
    <div className="grid gap-4">
      {[1, 2].map((i) => (
        <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all group">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center min-w-[60px]">
                <div className="text-sm font-bold">09:00</div>
                <div className="text-[10px] text-muted-foreground uppercase">AM</div>
              </div>
              <div className="h-10 w-[2px] bg-secondary" />
              <div>
                <h4 className="font-bold text-base">Example Subject {i}</h4>
                <p className="text-xs text-muted-foreground">Room {100 + i} • Prof. Sample</p>
              </div>
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button variant="outline" className="border-dashed border-2 py-8 rounded-xl opacity-60 hover:opacity-100 flex flex-col gap-2 h-auto">
        <Plus className="w-6 h-6" />
        <span className="text-xs">Add Class for {day}</span>
      </Button>
    </div>
  )
}
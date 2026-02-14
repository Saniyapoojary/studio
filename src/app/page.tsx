"use client"

import { Navigation } from "@/components/Navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AttendanceCard } from "@/components/AttendanceCard"
import { Clock, MapPin, Plus, BrainCircuit } from "lucide-react"
import { useState, useEffect } from "react"
import { attendanceSummaryRecommendation } from "@/ai/flows/attendance-summary-recommendation-flow"

const MOCK_TODAY_CLASSES = [
  { id: "1", name: "Data Structures", faculty: "Dr. Smith", startTime: "09:00", endTime: "10:00", room: "301" },
  { id: "2", name: "DBMS", faculty: "Prof. Jones", startTime: "11:30", endTime: "12:30", room: "205" },
  { id: "3", name: "Operating Systems", faculty: "Dr. Miller", startTime: "14:00", endTime: "15:00", room: "Lab 2" },
]

const MOCK_ATTENDANCE = [
  { id: "1", name: "Data Structures", attended: 22, total: 25 },
  { id: "2", name: "DBMS", attended: 18, total: 24 },
  { id: "3", name: "Operating Systems", attended: 24, total: 25 },
  { id: "4", name: "Web Dev", attended: 15, total: 20 },
]

export default function Dashboard() {
  const [recommendation, setRecommendation] = useState<any>(null)
  const [loadingAI, setLoadingAI] = useState(false)

  const getAIRecommendation = async () => {
    setLoadingAI(true)
    try {
      const result = await attendanceSummaryRecommendation({
        subjectsAttendance: MOCK_ATTENDANCE.map(s => ({
          subjectName: s.name,
          attendedClasses: s.attended,
          totalClasses: s.total
        }))
      })
      setRecommendation(result)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingAI(false)
    }
  }

  useEffect(() => {
    getAIRecommendation()
  }, [])

  return (
    <div className="flex min-h-screen bg-background pb-20 md:pb-0">
      <Navigation />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-primary-foreground mb-1">
            Good Morning, Saniya ✨
          </h1>
          <p className="text-muted-foreground">You have 3 classes scheduled for today.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-headline font-bold">Today's Classes</h2>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {MOCK_TODAY_CLASSES.map((cls) => (
                <Card key={cls.id} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex flex-col items-center justify-center text-xs font-bold text-primary">
                      <span>{cls.startTime.split(':')[0]}</span>
                      <span className="opacity-50">AM</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{cls.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {cls.startTime} - {cls.endTime}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {cls.room}</span>
                      </div>
                    </div>
                    <Button size="sm" className="rounded-full px-6">Mark Present</Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-headline font-bold">Overall Attendance</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_ATTENDANCE.map(item => (
                  <AttendanceCard 
                    key={item.id} 
                    subjectName={item.name} 
                    attended={item.attended} 
                    total={item.total} 
                  />
                ))}
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <BrainCircuit className="w-20 h-20" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                   AI Advisor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {loadingAI ? (
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 bg-white/20 rounded w-3/4"></div>
                    <div className="h-4 bg-white/20 rounded w-1/2"></div>
                  </div>
                ) : recommendation ? (
                  <>
                    <p className="text-sm font-medium leading-relaxed">
                      {recommendation.overallSummary}
                    </p>
                    <div className="space-y-2 pt-2 border-t border-white/20">
                      {recommendation.subjectRecommendations.slice(0, 2).map((rec: any, i: number) => (
                        <div key={i} className="bg-white/10 p-2 rounded text-xs">
                          <span className="font-bold">{rec.subjectName}:</span> {rec.recommendation}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm opacity-80 italic">Predicting your attendance patterns...</p>
                )}
              </CardContent>
            </Card>

            <Card className="border-dashed border-2 bg-transparent shadow-none">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <Plus className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Add New Subject</h4>
                  <p className="text-xs text-muted-foreground">Add to your weekly schedule</p>
                </div>
                <Button variant="outline" size="sm" className="w-full">Open Timetable</Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}
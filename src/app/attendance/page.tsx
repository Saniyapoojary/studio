"use client"

import { Navigation } from "@/components/Navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AttendanceCard } from "@/components/AttendanceCard"
import { Button } from "@/components/ui/button"
import { ClipboardCheck, TrendingUp, AlertCircle, Sparkles } from "lucide-react"

const MOCK_ATTENDANCE = [
  { id: "1", name: "Data Structures", attended: 22, total: 25, faculty: "Dr. Smith" },
  { id: "2", name: "DBMS", attended: 18, total: 24, faculty: "Prof. Jones" },
  { id: "3", name: "Operating Systems", attended: 24, total: 25, faculty: "Dr. Miller" },
  { id: "4", name: "Web Development", attended: 15, total: 20, faculty: "Prof. Anya" },
  { id: "5", name: "Discrete Math", attended: 10, total: 15, faculty: "Dr. Brown" },
]

export default function AttendancePage() {
  const overallAttended = MOCK_ATTENDANCE.reduce((acc, curr) => acc + curr.attended, 0)
  const overallTotal = MOCK_ATTENDANCE.reduce((acc, curr) => acc + curr.total, 0)
  const overallPercentage = (overallAttended / overallTotal) * 100

  return (
    <div className="flex min-h-screen bg-background pb-20 md:pb-0">
      <Navigation />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-primary-foreground mb-1">
            Attendance Overview
          </h1>
          <p className="text-muted-foreground">Detailed statistics per subject</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-primary text-white border-none shadow-lg">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80 mb-1">Overall Percentage</p>
                <h3 className="text-3xl font-headline font-bold">{overallPercentage.toFixed(1)}%</h3>
              </div>
              <TrendingUp className="w-8 h-8 opacity-30" />
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-md">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Attended</p>
                <h3 className="text-3xl font-headline font-bold">{overallAttended}</h3>
              </div>
              <ClipboardCheck className="w-8 h-8 text-secondary opacity-30" />
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-md">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Low Attendance</p>
                <h3 className="text-3xl font-headline font-bold text-destructive">2</h3>
              </div>
              <AlertCircle className="w-8 h-8 text-destructive opacity-30" />
            </CardContent>
          </Card>
          <Card className="bg-white border-none shadow-md">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Attendance Streak</p>
                <h3 className="text-3xl font-headline font-bold text-green-600">5 Days</h3>
              </div>
              <Sparkles className="w-8 h-8 text-green-600 opacity-30" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-4">
            <h2 className="text-xl font-headline font-bold">Subject Breakdown</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_ATTENDANCE.map(sub => (
                <AttendanceCard 
                  key={sub.id} 
                  subjectName={sub.name} 
                  attended={sub.attended} 
                  total={sub.total} 
                />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <h2 className="text-xl font-headline font-bold">Recent History</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                  <div className={`w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                  <div className="flex-1">
                    <p className="text-sm font-bold">Data Structures</p>
                    <p className="text-[10px] text-muted-foreground">Yesterday, 09:00 AM</p>
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${i % 2 === 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {i % 2 === 0 ? 'Present' : 'Absent'}
                  </span>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs text-primary">View Full History</Button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
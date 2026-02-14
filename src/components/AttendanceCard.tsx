"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react"

interface AttendanceCardProps {
  subjectName: string;
  attended: number;
  total: number;
  className?: string;
}

export function AttendanceCard({ subjectName, attended, total, className }: AttendanceCardProps) {
  const percentage = total > 0 ? (attended / total) * 100 : 0
  
  let statusColor = "text-destructive"
  let strokeColor = "bg-destructive"
  let Icon = AlertCircle

  if (percentage >= 90) {
    statusColor = "text-green-600"
    strokeColor = "bg-green-600"
    Icon = CheckCircle2
  } else if (percentage >= 85) {
    statusColor = "text-yellow-600"
    strokeColor = "bg-yellow-600"
    Icon = AlertTriangle
  }

  return (
    <Card className={cn("overflow-hidden border-none shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium truncate max-w-[150px]">{subjectName}</CardTitle>
        <Icon className={cn("w-4 h-4", statusColor)} />
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between mb-2">
          <span className={cn("text-2xl font-headline font-bold", statusColor)}>
            {percentage.toFixed(1)}%
          </span>
          <span className="text-xs text-muted-foreground">
            {attended}/{total} classes
          </span>
        </div>
        <Progress value={percentage} className="h-2" indicatorClassName={strokeColor} />
      </CardContent>
    </Card>
  )
}
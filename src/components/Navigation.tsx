"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Calendar, ClipboardCheck, Settings, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/timetable", label: "Timetable", icon: Calendar },
  { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t md:relative md:border-t-0 md:bg-transparent md:h-screen md:w-64 md:border-r p-2 md:p-6 flex md:flex-col items-center justify-around md:justify-start gap-2">
      <div className="hidden md:flex items-center gap-2 mb-8 w-full px-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <ClipboardCheck className="text-white w-5 h-5" />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight">ClassMateAI</span>
      </div>

      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col md:flex-row items-center gap-1 md:gap-3 px-3 py-2 md:px-4 md:py-3 rounded-xl transition-all w-full",
              isActive 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            <Icon className="w-5 h-5 md:w-5 md:h-5" />
            <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
          </Link>
        )
      })}

      <div className="hidden md:flex mt-auto w-full">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all w-full">
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </nav>
  )
}
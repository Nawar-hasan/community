"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react"

const PAST_EVENTS = [
  {
    id: 1,
    title: "جلسة تفاعلية حول الابتكار",
    date: "27 Oct 2025",
    time: "08:00 - 07:00",
    attendees: 15,
    category: "workshop",
  },
  {
    id: 2,
    title: "ندوة حول التفكير الإبداعي",
    date: "20 Oct 2025",
    time: "08:00 - 07:00",
    attendees: 22,
    category: "seminar",
  },
]

export function EventsPage() {
  const [currentMonth, setCurrentMonth] = useState("December 2025")

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-background border-purple-500/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center smooth-hover">
            <CalendarIcon className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">الفعاليات</h2>
            <p className="text-muted-foreground">تابع الفعاليات والورش التدريبية القادمة</p>
          </div>
        </div>
      </Card>

      {/* Calendar */}
      <Card className="p-6 floating-card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">{currentMonth}</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="smooth-hover bg-transparent">
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="smooth-hover bg-transparent">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"].map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-muted-foreground p-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 5
            const isCurrentMonth = day > 0 && day <= 31
            return (
              <div
                key={i}
                className={`aspect-square flex items-center justify-center rounded-lg smooth-hover ${
                  isCurrentMonth ? "bg-muted/30 hover:bg-muted cursor-pointer" : "text-muted-foreground/30"
                }`}
              >
                {isCurrentMonth ? day : ""}
              </div>
            )
          })}
        </div>
      </Card>

      {/* No Upcoming Events */}
      <Card className="p-12 text-center floating-card">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <CalendarIcon className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-bold mb-2">لا توجد فعاليات قادمة</h3>
        <p className="text-muted-foreground mb-4">ترقب إعلاناتنا عن الفعاليات والورش القادمة</p>
        <Button className="smooth-hover">تفعيل الإشعارات</Button>
      </Card>

      {/* Past Events */}
      <Card className="p-6 floating-card">
        <h3 className="text-lg font-bold mb-4">الفعاليات السابقة</h3>
        <div className="space-y-4">
          {PAST_EVENTS.map((event) => (
            <div key={event.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl smooth-hover">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white">
                <div className="text-xs font-semibold">{event.date.split(" ")[1]}</div>
                <div className="text-2xl font-bold">{event.date.split(" ")[0]}</div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">{event.title}</h4>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{event.attendees} مشارك</span>
                  </div>
                </div>
              </div>
              <Badge>{event.category === "workshop" ? "ورشة عمل" : "ندوة"}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

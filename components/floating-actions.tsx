"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, MessageSquare, Users, TrendingUp, X } from "lucide-react"
import { CreatePostModal } from "./create-post-modal"

export function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { icon: MessageSquare, label: "منشور جديد", color: "from-purple-500 to-purple-600", action: "post" },
    { icon: Users, label: "دعوة أصدقاء", color: "from-green-500 to-green-600", action: "invite" },
    { icon: TrendingUp, label: "إحصائياتي", color: "from-purple-500 to-purple-600", action: "stats" },
  ]

  return (
    <div className="fixed bottom-8 left-8 z-50">
      <div className="relative">
        {isOpen && (
          <div className="absolute bottom-20 left-0 space-y-3 animate-in slide-in-from-bottom">
            {actions.map((action, index) => {
              if (action.action === "post") {
                return (
                  <CreatePostModal key={index}>
                    <Button
                      size="lg"
                      className={`bg-gradient-to-r ${action.color} text-white shadow-lg smooth-hover w-full justify-start gap-3 min-w-[200px]`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <action.icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{action.label}</span>
                    </Button>
                  </CreatePostModal>
                )
              }
              return (
                <Button
                  key={index}
                  size="lg"
                  className={`bg-gradient-to-r ${action.color} text-white shadow-lg smooth-hover w-full justify-start gap-3 min-w-[200px]`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => console.log("[v0] Action clicked:", action.action)}
                >
                  <action.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              )
            })}
          </div>
        )}

        <Button
          size="lg"
          className={`bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-2xl smooth-hover transition-all duration-300 ${
            isOpen ? "rotate-45" : ""
          } rounded-full w-16 h-16 p-0`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </Button>
      </div>
    </div>
  )
}

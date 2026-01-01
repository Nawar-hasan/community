"use client"

import { Home, Megaphone, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Sidebar({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const items = [
    { id: "home", icon: Home, label: "Home" },
    { id: "announcements", icon: Megaphone, label: "Announcements" },
    { id: "innovation", icon: Rocket, label: "الابتكار_التفكير_الإبداعي" },
  ]

  return (
    <aside className="hidden md:block fixed right-0 top-16 h-[calc(100vh-4rem)] w-64 border-l border-border bg-card/50 backdrop-blur-sm p-4">
      <nav className="space-y-2">
        {items.map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 smooth-hover",
              activeTab === item.id && "bg-primary text-primary-foreground",
            )}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="mt-8 p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20">
        <p className="text-sm font-semibold mb-2">انضم للمجتمع المتقدم</p>
        <p className="text-xs text-muted-foreground mb-3">احصل على محتوى حصري وشهادات معتمدة</p>
        <Button size="sm" className="w-full smooth-hover">
          ترقية العضوية
        </Button>
      </div>
    </aside>
  )
}

"use client"

import {
  LayoutDashboard,
  Users,
  FileText,
  Shield,
  CreditCard,
  FolderOpen,
  BarChart3,
  Palette,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AdminSidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const menuItems = [
  { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "members", label: "إدارة الأعضاء", icon: Users },
  { id: "posts", label: "إدارة المنشورات", icon: FileText },
  { id: "roles", label: "الأدوار والصلاحيات", icon: Shield },
  { id: "subscriptions", label: "الباقات والاشتراكات", icon: CreditCard },
  { id: "content", label: "إدارة المحتوى", icon: FolderOpen },
  { id: "analytics", label: "التحليلات والإحصائيات", icon: BarChart3 },
  { id: "theme", label: "إعدادات الثيم", icon: Palette },
]

export function AdminSidebar({ activeSection, setActiveSection }: AdminSidebarProps) {
  return (
    <aside className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-64 bg-card/40 backdrop-blur-xl border-l border-primary/20 overflow-y-auto z-20 shadow-2xl shadow-primary/10">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                "hover:bg-primary/20 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20",
                activeSection === item.id
                  ? "bg-gradient-to-l from-primary/30 to-accent/30 text-primary border border-primary/30 shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}

        <div className="pt-4 mt-4 border-t border-primary/20">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-5 w-5" />
            <span>تسجيل الخروج</span>
          </Button>
        </div>
      </nav>
    </aside>
  )
}

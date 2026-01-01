"use client"

import { Bell, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-primary/20">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Image src="/logo-novologia.png" alt="Novologia" width={180} height={45} className="object-contain" />
          <div className="hidden md:block px-4 py-1.5 bg-primary/20 rounded-full border border-primary/30">
            <span className="text-sm font-medium text-primary">لوحة التحكم</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </Button>

          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>

          <div className="flex items-center gap-3 pr-3 border-r border-primary/20">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium">المدير العام</p>
              <p className="text-xs text-muted-foreground">admin@novologia.com</p>
            </div>
            <Avatar className="ring-2 ring-primary/30">
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback className="bg-primary text-primary-foreground">AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  )
}

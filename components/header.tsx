"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Search, Sun, Moon, Menu, User, Settings, LogOut } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LoginModal } from "./auth/login-modal"
import { ProfileModal } from "./auth/profile-modal"
import Image from "next/image"

export function Header({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [notifications, setNotifications] = useState(0)
  const [loginOpen, setLoginOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    document.documentElement.classList.toggle("dark")
  }

  const tabs = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "members", label: "Members" },
    { id: "leaderboard", label: "Leaderboard" },
    { id: "events", label: "Events" },
    { id: "learning", label: "Learning" },
    { id: "discussion", label: "Discussion" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("home")}>
              <Image
                src="/logo-novologia.png"
                alt="Novologia"
                width={180}
                height={48}
                className="h-10 w-auto smooth-hover"
                priority
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab(tab.id)}
                  className="smooth-hover"
                >
                  {tab.label}
                </Button>
              ))}
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-2">
              <div className="hidden md:flex relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="بحث..." className="pr-10 w-64" />
              </div>

              <Button variant="ghost" size="icon" onClick={toggleTheme} className="smooth-hover">
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>

              {isLoggedIn ? (
                <>
                  <Button variant="ghost" size="icon" className="smooth-hover relative">
                    <Bell className="w-5 h-5" />
                    {notifications > 0 && (
                      <span className="absolute top-1 left-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
                    )}
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="smooth-hover">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-sm font-bold">
                            A
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuItem onClick={() => setProfileOpen(true)}>
                        <User className="w-4 h-4 ml-2" />
                        الملف الشخصي
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="w-4 h-4 ml-2" />
                        الإعدادات
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setIsLoggedIn(false)}>
                        <LogOut className="w-4 h-4 ml-2" />
                        تسجيل الخروج
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Button variant="default" onClick={() => setLoginOpen(true)} className="smooth-hover">
                  تسجيل الدخول
                </Button>
              )}

              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
      <ProfileModal open={profileOpen} onOpenChange={setProfileOpen} />
    </>
  )
}

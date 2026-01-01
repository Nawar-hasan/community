"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Search, Clock, Calendar, Shield, Star } from "lucide-react"

const MEMBERS_DATA = {
  active: [
    {
      id: 1,
      name: "Steve",
      username: "steve-7u6LpQ@",
      avatar: "",
      status: "active",
      lastActive: "منذ 3 أيام",
      joined: "24 Dec 2025",
      role: "member",
    },
    {
      id: 2,
      name: "Aya Farid",
      username: "aya-farid-6nU0gA@",
      avatar: "",
      status: "active",
      lastActive: "منذ شهر",
      joined: "25 Nov 2025",
      role: "member",
    },
    {
      id: 3,
      name: "Huda Suliman",
      username: "huda-suliman-6yYNsH@",
      avatar: "",
      status: "active",
      lastActive: "منذ شهر",
      joined: "24 Nov 2025",
      role: "member",
    },
    {
      id: 4,
      name: "Danielle tucker",
      username: "danielle-tucker-6iPyTc@",
      avatar: "",
      status: "active",
      lastActive: "منذ شهر",
      joined: "23 Nov 2025",
      role: "member",
    },
  ],
  admins: [
    {
      id: 1,
      name: "Osama Badandy",
      username: "@osamabadandy",
      avatar: "",
      status: "active",
      lastActive: "منذ ساعة",
      joined: "01 Jan 2024",
      role: "admin",
    },
    {
      id: 2,
      name: "Mona Taher",
      username: "@monataher",
      avatar: "",
      status: "active",
      lastActive: "منذ يوم",
      joined: "15 Jan 2024",
      role: "admin",
    },
  ],
  contributors: [
    {
      id: 1,
      name: "مرام هنداوي",
      username: "@maramhendawy",
      avatar: "",
      status: "active",
      lastActive: "منذ 5 أيام",
      joined: "10 Feb 2024",
      role: "contributor",
    },
  ],
}

export function MembersPage() {
  const [activeTab, setActiveTab] = useState("active")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredMembers = MEMBERS_DATA[activeTab as keyof typeof MEMBERS_DATA].filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.username.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const totalMembers = MEMBERS_DATA.active.length + MEMBERS_DATA.admins.length + MEMBERS_DATA.contributors.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-background border-purple-500/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center smooth-hover">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">الأعضاء</h2>
            <p className="text-muted-foreground">تعرف على أعضاء مجتمع المبدعين</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{totalMembers}+</div>
            <div className="text-xs text-muted-foreground">عضو نشط</div>
          </div>
        </div>
      </Card>

      {/* Search */}
      <Card className="p-4 floating-card">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="ابحث عن عضو..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
      </Card>

      {/* Members Tabs */}
      <Card className="p-6 floating-card">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active" className="gap-2">
              <Star className="w-4 h-4" />
              Active {MEMBERS_DATA.active.length}
            </TabsTrigger>
            <TabsTrigger value="admins" className="gap-2">
              <Shield className="w-4 h-4" />
              Admins {MEMBERS_DATA.admins.length}
            </TabsTrigger>
            <TabsTrigger value="contributors" className="gap-2">
              <Users className="w-4 h-4" />
              Contributors {MEMBERS_DATA.contributors.length}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            <MembersList members={filteredMembers} />
          </TabsContent>

          <TabsContent value="admins" className="mt-6">
            <MembersList members={filteredMembers} />
          </TabsContent>

          <TabsContent value="contributors" className="mt-6">
            <MembersList members={filteredMembers} />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

function MembersList({ members }: { members: (typeof MEMBERS_DATA.active)[0][] }) {
  return (
    <div className="space-y-3">
      {members.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">لا توجد نتائج</div>
      ) : (
        members.map((member) => (
          <div key={member.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl smooth-hover">
            {/* Avatar */}
            <Avatar className="w-14 h-14 ring-2 ring-primary/20">
              <AvatarImage src={member.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-lg">
                {member.name[0]}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold">{member.name}</h4>
                {member.role === "admin" && (
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                    <Shield className="w-3 h-3 ml-1" />
                    Admin
                  </Badge>
                )}
                {member.role === "contributor" && (
                  <Badge className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                    <Star className="w-3 h-3 ml-1" />
                    Contributor
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{member.username}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>نشط {member.lastActive}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>انضم {member.joined}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <Button variant="outline" size="sm" className="smooth-hover bg-transparent">
              عرض الملف
            </Button>
          </div>
        ))
      )}
    </div>
  )
}

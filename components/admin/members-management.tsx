"use client"

import { useState } from "react"
import { Users, Search, Filter, MoreVertical, Edit, Trash2, Ban, CheckCircle, Mail, Plus, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function MembersManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  const members = [
    {
      id: 1,
      name: "أسامة بدندي",
      email: "osama@example.com",
      role: "مدير",
      subscription: "متقدمة",
      points: 256,
      status: "نشط",
      joinDate: "2024-01-15",
    },
    {
      id: 2,
      name: "منى طاهر",
      email: "mona@example.com",
      role: "عضو",
      subscription: "أساسية",
      points: 234,
      status: "نشط",
      joinDate: "2024-02-20",
    },
    {
      id: 3,
      name: "مريم هنداوي",
      email: "mariam@example.com",
      role: "مساهم",
      subscription: "متقدمة",
      points: 198,
      status: "نشط",
      joinDate: "2024-03-10",
    },
    {
      id: 4,
      name: "أحمد علي",
      email: "ahmed@example.com",
      role: "عضو",
      subscription: "مجانية",
      points: 145,
      status: "غير نشط",
      joinDate: "2024-04-05",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            إدارة الأعضاء
          </h1>
          <p className="text-muted-foreground">إدارة جميع أعضاء المنصة وصلاحياتهم</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            تصدير
          </Button>
          <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
            <Plus className="h-4 w-4" />
            إضافة عضو
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">1,284</p>
              <p className="text-sm text-muted-foreground">إجمالي الأعضاء</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-green-500 to-green-700">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">1,156</p>
              <p className="text-sm text-muted-foreground">أعضاء نشطين</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">456</p>
              <p className="text-sm text-muted-foreground">مشتركين مدفوعين</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700">
              <Ban className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">أعضاء محظورين</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="البحث عن أعضاء..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            تصفية
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">العضو</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الدور</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الاشتراك</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">النقاط</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الحالة</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">تاريخ الانضمام</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="ring-2 ring-primary/30">
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                          {member.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="px-3 py-1 bg-primary/20 rounded-full text-sm font-medium">{member.role}</span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.subscription === "متقدمة"
                          ? "bg-gradient-to-r from-purple-500/20 to-violet-500/20 text-purple-400"
                          : member.subscription === "أساسية"
                            ? "bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-violet-400"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {member.subscription}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="font-medium text-primary">{member.points}</span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.status === "نشط" ? "bg-green-500/20 text-green-400" : "bg-orange-500/20 text-orange-400"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-muted-foreground">{member.joinDate}</td>
                  <td className="p-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card/95 backdrop-blur-lg border-primary/20">
                        <DropdownMenuItem className="gap-2">
                          <Edit className="h-4 w-4" />
                          تعديل
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Mail className="h-4 w-4" />
                          إرسال رسالة
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 text-orange-500">
                          <Ban className="h-4 w-4" />
                          حظر
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <Trash2 className="h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

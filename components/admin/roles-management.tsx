"use client"

import { Shield, Users, Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RolesManagement() {
  const roles = [
    {
      name: "مدير",
      description: "صلاحيات كاملة لإدارة المنصة",
      users: 4,
      color: "from-purple-500 to-purple-700",
      permissions: ["إدارة الأعضاء", "إدارة المحتوى", "إدارة الإعدادات", "التحليلات"],
    },
    {
      name: "مشرف",
      description: "إدارة المحتوى والمنشورات",
      users: 12,
      color: "from-violet-500 to-violet-700",
      permissions: ["إدارة المنشورات", "مراجعة المحتوى", "إدارة التعليقات"],
    },
    {
      name: "مساهم",
      description: "نشر محتوى متقدم",
      users: 45,
      color: "from-fuchsia-500 to-fuchsia-700",
      permissions: ["نشر المنشورات", "التعليق", "المشاركة في الفعاليات"],
    },
    {
      name: "عضو",
      description: "الأعضاء العاديين",
      users: 1223,
      color: "from-purple-600 to-pink-600",
      permissions: ["التصفح", "التعليق", "الإعجاب"],
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            الأدوار والصلاحيات
          </h1>
          <p className="text-muted-foreground">إدارة أدوار المستخدمين وصلاحياتهم</p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
          <Plus className="h-4 w-4" />
          إضافة دور جديد
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {roles.map((role, index) => (
          <div
            key={index}
            className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${role.color}`}>
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{role.name}</h3>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4 p-3 bg-primary/10 rounded-lg">
              <Users className="h-4 w-4 text-primary" />
              <span className="font-medium">{role.users} عضو</span>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground mb-2">الصلاحيات:</p>
              <div className="flex flex-wrap gap-2">
                {role.permissions.map((permission, idx) => (
                  <span key={idx} className="px-3 py-1 bg-primary/20 rounded-full text-xs font-medium">
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

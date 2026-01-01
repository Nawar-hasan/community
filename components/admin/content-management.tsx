"use client"

import { Plus, Edit, Eye, Trash2, Calendar, BookOpen, Info, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function ContentManagement() {
  const sections = [
    {
      id: "about",
      name: "صفحة من نحن",
      icon: Info,
      lastUpdate: "2024-12-20",
      status: "منشور",
    },
    {
      id: "learning",
      name: "صفحة التعلم",
      icon: GraduationCap,
      lastUpdate: "2024-12-18",
      status: "منشور",
    },
    {
      id: "events",
      name: "صفحة الفعاليات",
      icon: Calendar,
      lastUpdate: "2024-12-15",
      status: "منشور",
    },
    {
      id: "discussion",
      name: "صفحة المناقشات",
      icon: BookOpen,
      lastUpdate: "2024-12-10",
      status: "منشور",
    },
  ]

  const courses = [
    { name: "CDTP - محترف التفكير التصميمي", price: 1990, enrolled: 145, status: "نشط" },
    { name: "CInS - استراتيجي الابتكار", price: 2375, enrolled: 98, status: "نشط" },
    { name: "CInP - محترف الابتكار", price: 1990, enrolled: 234, status: "نشط" },
    { name: "CCInO - الرئيس التنفيذي للابتكار", price: 3700, enrolled: 67, status: "نشط" },
    { name: "AInA - مقيم الابتكار", price: 2850, enrolled: 123, status: "نشط" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            إدارة المحتوى
          </h1>
          <p className="text-muted-foreground">إدارة أقسام وصفحات المنصة</p>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">الشعار والهوية البصرية</h2>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Edit className="h-4 w-4" />
            تحديث الشعار
          </Button>
        </div>
        <div className="flex items-center gap-6 p-6 bg-primary/5 rounded-lg">
          <div className="p-4 bg-card rounded-lg">
            <Image src="/logo-novologia.png" alt="Logo" width={200} height={50} className="object-contain" />
          </div>
          <div>
            <p className="font-medium mb-1">شعار Novologia</p>
            <p className="text-sm text-muted-foreground">الهوية البصرية الرسمية للمنصة</p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">أقسام المنصة</h2>
          <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
            <Plus className="h-4 w-4" />
            إضافة قسم
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <div
                key={section.id}
                className="p-4 bg-primary/5 rounded-lg border border-primary/10 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold">{section.name}</h3>
                      <p className="text-xs text-muted-foreground">آخر تحديث: {section.lastUpdate}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                    {section.status}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent flex-1">
                    <Eye className="h-3 w-3" />
                    معاينة
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent flex-1">
                    <Edit className="h-3 w-3" />
                    تعديل
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">الدورات التدريبية</h2>
          <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
            <Plus className="h-4 w-4" />
            إضافة دورة
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">اسم الدورة</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">السعر</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">المسجلين</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الحالة</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, index) => (
                <tr key={index} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                  <td className="p-3 font-medium">{course.name}</td>
                  <td className="p-3 text-green-500 font-medium">SR {course.price.toLocaleString()}</td>
                  <td className="p-3">
                    <span className="px-3 py-1 bg-primary/20 rounded-full text-sm">{course.enrolled} متدرب</span>
                  </td>
                  <td className="p-3">
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                      {course.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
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

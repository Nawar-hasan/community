"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Award, Clock, BarChart, ShoppingCart } from "lucide-react"

const COURSES = [
  {
    id: 1,
    title: "شهادة الرئيس التنفيذي المعتمد للابتكار",
    code: "CCInO",
    description:
      "تعد شهادة الرئيس التنفيذي المعتمد للابتكار (CCInO) من معهد الابتكار العالمي (GInI) برنامجاً متقدماً للقادة.",
    price: "SR 3,700.00",
    duration: "6 أسابيع",
    level: "متقدم",
    students: 45,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 2,
    title: "شهادة استراتيجي الابتكار المعتمد",
    code: "CInS",
    description:
      "تعد شهادة استراتيجي الابتكار المعتمد (CInS) من معهد الابتكار العالمي (GInI) برنامجاً متقدماً لقيادة الابتكار.",
    price: "SR 2,375.00",
    duration: "5 أسابيع",
    level: "متوسط",
    students: 78,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 3,
    title: "شهادة محترف الابتكار المعتمد",
    code: "CInP",
    description:
      "تطرح هذه الدورة التدريبية المقدمة منذ معهد الابتكار العالمي (GInI) مفاهيم متقدمة للابتكار الشخصي والمؤسساتي.",
    price: "SR 1,990.00",
    duration: "4 أسابيع",
    level: "مبتدئ",
    students: 120,
    image: "/placeholder.svg?height=300&width=400",
  },
]

export function LearningPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-background border-green-500/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center smooth-hover">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">التعلم</h2>
            <p className="text-muted-foreground">دورات معتمدة للتحضير لشهادات معهد الابتكار العالمي</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{COURSES.length}</div>
            <div className="text-xs text-muted-foreground">دورة متاحة</div>
          </div>
        </div>
      </Card>

      {/* Courses */}
      <div className="grid gap-6">
        {COURSES.map((course) => (
          <Card key={course.id} className="overflow-hidden floating-card smooth-hover">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-2 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Badge className="mb-2">{course.code}</Badge>
                    <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-primary">{course.price}</div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">{course.description}</p>

                <div className="flex items-center gap-6 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart className="w-4 h-4" />
                    <span>{course.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>شهادة معتمدة</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button className="gap-2 smooth-hover">
                    <ShoppingCart className="w-4 h-4" />
                    اشتر الآن
                  </Button>
                  <Button variant="outline" className="smooth-hover bg-transparent">
                    تفاصيل أكثر
                  </Button>
                  <div className="mr-auto text-sm text-muted-foreground">{course.students} طالب مسجل</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <Card className="p-8 text-center floating-card bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <h3 className="text-2xl font-bold mb-2">هل تريد ترقية عضويتك؟</h3>
        <p className="text-muted-foreground mb-4">احصل على دورة مجانية واحدة كل شهر مع باقة النخبة</p>
        <Button size="lg" className="smooth-hover">
          ترقية للباقة المميزة
        </Button>
      </Card>
    </div>
  )
}

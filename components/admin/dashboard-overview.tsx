"use client"

import { Users, FileText, TrendingUp, DollarSign, Activity, Award, MessageSquare, Calendar } from "lucide-react"

export function DashboardOverview() {
  const stats = [
    {
      title: "إجمالي الأعضاء",
      value: "1,284",
      change: "+12.5%",
      icon: Users,
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "المنشورات النشطة",
      value: "856",
      change: "+8.2%",
      icon: FileText,
      color: "from-violet-500 to-violet-700",
    },
    {
      title: "الإيرادات الشهرية",
      value: "$12,450",
      change: "+23.1%",
      icon: DollarSign,
      color: "from-fuchsia-500 to-fuchsia-700",
    },
    {
      title: "معدل التفاعل",
      value: "78%",
      change: "+5.4%",
      icon: Activity,
      color: "from-purple-600 to-pink-600",
    },
  ]

  const recentActivity = [
    { user: "أحمد محمد", action: "انضم إلى المجتمع", time: "منذ 5 دقائق" },
    { user: "سارة أحمد", action: "نشر منشور جديد", time: "منذ 12 دقيقة" },
    { user: "محمد علي", action: "اشترك في الباقة المتقدمة", time: "منذ 23 دقيقة" },
    { user: "فاطمة حسن", action: "حصل على شارة الإنجاز", time: "منذ 35 دقيقة" },
  ]

  const topMembers = [
    { name: "أسامة بدندي", points: 256, avatar: "OB" },
    { name: "منى طاهر", points: 234, avatar: "MT" },
    { name: "مريم هنداوي", points: 198, avatar: "MH" },
    { name: "أسامة عيد", points: 176, avatar: "AE" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
          لوحة التحكم الرئيسية
        </h1>
        <p className="text-muted-foreground">نظرة شاملة على نشاط المنصة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card hover:scale-105 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-green-500">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">النشاط الأخير</h2>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                <div>
                  <p className="font-medium">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">أفضل الأعضاء</h2>
          </div>
          <div className="space-y-4">
            {topMembers.map((member, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.points} نقطة</p>
                  </div>
                </div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm">
                  #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">2,456</h3>
          <p className="text-sm text-muted-foreground">التعليقات هذا الشهر</p>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">12</h3>
          <p className="text-sm text-muted-foreground">الفعاليات القادمة</p>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">+156</h3>
          <p className="text-sm text-muted-foreground">أعضاء جدد هذا الأسبوع</p>
        </div>
      </div>
    </div>
  )
}

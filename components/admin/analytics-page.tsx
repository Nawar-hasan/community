"use client"

import { BarChart3, TrendingUp, Users, Eye, MessageSquare, Heart, Calendar, Activity } from "lucide-react"

export function AnalyticsPage() {
  const stats = [
    { title: "إجمالي الزيارات", value: "45,234", change: "+12.5%", icon: Eye, color: "from-purple-500 to-purple-700" },
    {
      title: "المستخدمون النشطون",
      value: "8,456",
      change: "+8.2%",
      icon: Activity,
      color: "from-violet-500 to-violet-700",
    },
    {
      title: "التفاعلات",
      value: "23,456",
      change: "+23.1%",
      icon: Heart,
      color: "from-fuchsia-500 to-fuchsia-700",
    },
    {
      title: "التعليقات",
      value: "5,678",
      change: "+5.4%",
      icon: MessageSquare,
      color: "from-purple-600 to-pink-600",
    },
  ]

  const topPosts = [
    { title: "10 استراتيجيات لتطوير سويتك", views: 1234, likes: 234, comments: 45 },
    { title: "شهادة محترف التفكير التصميمي", views: 2345, likes: 345, comments: 67 },
    { title: "6 أسباب تجعلك لن تكون مذهلا", views: 3456, likes: 456, comments: 89 },
  ]

  const monthlyData = [
    { month: "يناير", users: 450, posts: 120, revenue: 12500 },
    { month: "فبراير", users: 520, posts: 145, revenue: 15800 },
    { month: "مارس", users: 680, posts: 178, revenue: 18900 },
    { month: "أبريل", users: 750, posts: 198, revenue: 22400 },
    { month: "مايو", users: 890, posts: 234, revenue: 28700 },
    { month: "يونيو", users: 1050, posts: 267, revenue: 34200 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
          التحليلات والإحصائيات
        </h1>
        <p className="text-muted-foreground">تقارير شاملة عن أداء المنصة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card"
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
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">أكثر المنشورات مشاهدة</h2>
          </div>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div key={index} className="p-4 bg-primary/5 rounded-lg">
                <h3 className="font-bold mb-3">{post.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {post.views}
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {post.likes}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    {post.comments}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">نمو المنصة الشهري</h2>
          </div>
          <div className="space-y-3">
            {monthlyData.map((data, index) => (
              <div key={index} className="p-3 bg-primary/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{data.month}</span>
                  <span className="text-sm text-green-500 font-medium">${data.revenue.toLocaleString()}</span>
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>{data.users} مستخدم</span>
                  <span>{data.posts} منشور</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">234</h3>
          <p className="text-sm text-muted-foreground">متوسط الزيارات اليومية</p>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <Users className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">4.2 دقيقة</h3>
          <p className="text-sm text-muted-foreground">متوسط مدة الجلسة</p>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card text-center">
          <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-3xl font-bold mb-1">68%</h3>
          <p className="text-sm text-muted-foreground">معدل التفاعل</p>
        </div>
      </div>
    </div>
  )
}

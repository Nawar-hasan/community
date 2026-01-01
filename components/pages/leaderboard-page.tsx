"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Medal, Crown, TrendingUp, Zap } from "lucide-react"

const LEADERBOARD_DATA = {
  "7days": [{ id: 1, name: "Osama Badandy", username: "@osamabadandy", points: 1, avatar: "", rank: 1 }],
  "30days": [{ id: 1, name: "Osama Badandy", username: "@osamabadandy", points: 20, avatar: "", rank: 1 }],
  alltime: [
    { id: 1, name: "Osama Badandy", username: "@osamabadandy", points: 256, avatar: "", rank: 1 },
    { id: 2, name: "Mona Taher", username: "@monataher", points: 25, avatar: "", rank: 2 },
    { id: 3, name: "مرام هنداوي", username: "@maramhendawy", points: 19, avatar: "", rank: 3 },
    { id: 4, name: "أسامة عيد Badandy", username: "@osamaid", points: 6, avatar: "", rank: 4 },
    { id: 5, name: "Hamza Qawasmi", username: "@hamzaq", points: 4, avatar: "", rank: 5 },
  ],
}

export function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("alltime")

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-background border-yellow-500/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center smooth-hover">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">لوحة المتصدرين</h2>
            <p className="text-muted-foreground">تنافس مع أفضل المبدعين واكسب النقاط</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">10%</div>
            <div className="text-xs text-muted-foreground">معدل التقدم</div>
          </div>
        </div>
      </Card>

      {/* Leaderboard Tabs */}
      <Card className="p-6 floating-card">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="7days" className="gap-2">
              <Zap className="w-4 h-4" />7 أيام
            </TabsTrigger>
            <TabsTrigger value="30days" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              30 يوم
            </TabsTrigger>
            <TabsTrigger value="alltime" className="gap-2">
              <Crown className="w-4 h-4" />
              الكل
            </TabsTrigger>
          </TabsList>

          <TabsContent value="7days" className="mt-6">
            <LeaderboardList data={LEADERBOARD_DATA["7days"]} period="7 أيام" />
          </TabsContent>

          <TabsContent value="30days" className="mt-6">
            <LeaderboardList data={LEADERBOARD_DATA["30days"]} period="30 يوم" />
          </TabsContent>

          <TabsContent value="alltime" className="mt-6">
            <LeaderboardList data={LEADERBOARD_DATA.alltime} period="كل الأوقات" />
          </TabsContent>
        </Tabs>
      </Card>

      {/* Points Info */}
      <Card className="p-6 floating-card smooth-hover">
        <h3 className="text-lg font-bold mb-4">كيف تكسب النقاط؟</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <PointsInfo icon="💬" title="نشر منشور" points="+5 نقاط" />
          <PointsInfo icon="❤️" title="الحصول على إعجاب" points="+1 نقطة" />
          <PointsInfo icon="💭" title="التعليق" points="+2 نقطة" />
          <PointsInfo icon="🎓" title="إتمام دورة" points="+50 نقطة" />
          <PointsInfo icon="🏆" title="الفوز بمسابقة" points="+100 نقطة" />
          <PointsInfo icon="⭐" title="نشاط يومي" points="+3 نقاط" />
        </div>
      </Card>
    </div>
  )
}

function LeaderboardList({ data, period }: { data: (typeof LEADERBOARD_DATA.alltime)[0][]; period: string }) {
  return (
    <div className="space-y-3">
      {data.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">لا توجد بيانات لهذه الفترة</div>
      ) : (
        data.map((user) => (
          <div
            key={user.id}
            className={`flex items-center gap-4 p-4 rounded-xl smooth-hover ${
              user.rank <= 3
                ? "bg-gradient-to-r from-yellow-500/10 to-background border border-yellow-500/20"
                : "bg-muted/30"
            }`}
          >
            {/* Rank */}
            <div className="flex-shrink-0 w-12 text-center">
              {user.rank === 1 && (
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center smooth-hover">
                  <Crown className="w-6 h-6 text-white" />
                </div>
              )}
              {user.rank === 2 && (
                <div className="w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center smooth-hover">
                  <Medal className="w-6 h-6 text-white" />
                </div>
              )}
              {user.rank === 3 && (
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center smooth-hover">
                  <Medal className="w-6 h-6 text-white" />
                </div>
              )}
              {user.rank > 3 && (
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-xl font-bold text-muted-foreground">
                  {user.rank}
                </div>
              )}
            </div>

            {/* User Info */}
            <Avatar className="w-12 h-12 ring-2 ring-primary/20">
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h4 className="font-semibold">{user.name}</h4>
              <p className="text-sm text-muted-foreground">{user.username}</p>
            </div>

            {/* Points */}
            <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-2 text-lg font-bold">
              +{user.points}
            </Badge>
          </div>
        ))
      )}
    </div>
  )
}

function PointsInfo({ icon, title, points }: { icon: string; title: string; points: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg smooth-hover">
      <div className="text-3xl">{icon}</div>
      <div>
        <h4 className="font-semibold text-sm">{title}</h4>
        <p className="text-xs text-primary font-bold">{points}</p>
      </div>
    </div>
  )
}

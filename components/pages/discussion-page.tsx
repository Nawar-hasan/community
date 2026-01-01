"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, ThumbsUp, Reply, Send } from "lucide-react"

const DISCUSSIONS = [
  {
    id: 1,
    author: "Osama Badandy",
    avatar: "",
    time: "منذ ساعتين",
    topic: "كيف نطبق التفكير التصميمي في المشاريع الصغيرة؟",
    content:
      "أريد أن أعرف تجاربكم في تطبيق منهجية التفكير التصميمي على المشاريع الصغيرة. هل هناك أدوات أو طرق مبسطة تنصحون بها؟",
    replies: 8,
    likes: 15,
    tags: ["التفكير التصميمي", "مشاريع صغيرة"],
  },
  {
    id: 2,
    author: "Mona Taher",
    avatar: "",
    time: "منذ 5 ساعات",
    topic: "ما هي أفضل الكتب للابتكار؟",
    content:
      "أبحث عن توصيات لكتب عن الابتكار والإبداع باللغة العربية أو الإنجليزية. ما هي الكتب التي غيرت طريقة تفكيركم؟",
    replies: 12,
    likes: 23,
    tags: ["كتب", "قراءة"],
  },
  {
    id: 3,
    author: "مرام هنداوي",
    avatar: "",
    time: "منذ يوم",
    topic: "تجربتي مع شهادة CInP",
    content:
      "أنهيت للتو دورة شهادة محترف الابتكار المعتمد. كانت تجربة رائعة! سأشارككم أهم ما تعلمته وكيف أخطط لتطبيقه في عملي.",
    replies: 5,
    likes: 18,
    tags: ["شهادات", "تجربة شخصية"],
  },
]

export function DiscussionPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-orange-500/10 via-red-500/5 to-background border-orange-500/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center smooth-hover">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">المناقشات</h2>
            <p className="text-muted-foreground">شارك أفكارك واستفساراتك مع المجتمع</p>
          </div>
        </div>
      </Card>

      {/* Start Discussion */}
      <Card className="p-6 floating-card">
        <h3 className="text-lg font-bold mb-4">ابدأ مناقشة جديدة</h3>
        <div className="space-y-3">
          <Textarea placeholder="ما الذي تريد مناقشته اليوم؟" rows={4} />
          <div className="flex justify-end">
            <Button className="gap-2 smooth-hover">
              <Send className="w-4 h-4" />
              نشر المناقشة
            </Button>
          </div>
        </div>
      </Card>

      {/* Discussions List */}
      {DISCUSSIONS.map((discussion) => (
        <Card key={discussion.id} className="p-6 floating-card smooth-hover">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="w-12 h-12 ring-2 ring-primary/20">
              <AvatarImage src={discussion.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
                {discussion.author[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-semibold">{discussion.author}</h4>
              <p className="text-xs text-muted-foreground">{discussion.time}</p>
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">{discussion.topic}</h3>
          <p className="text-muted-foreground mb-4 leading-relaxed">{discussion.content}</p>

          <div className="flex items-center gap-2 mb-4">
            {discussion.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <Button variant="ghost" size="sm" className="gap-2 smooth-hover">
              <ThumbsUp className="w-4 h-4" />
              {discussion.likes}
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 smooth-hover">
              <Reply className="w-4 h-4" />
              {discussion.replies} رد
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, MoreHorizontal, Bookmark } from "lucide-react"
import { CreatePostModal } from "./create-post-modal"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const SAMPLE_POSTS = [
  {
    id: 1,
    author: "Osama Badandy",
    authorImage: "",
    time: "منذ أسبوع واحد",
    category: "الابتكار_التفكير_الإبداعي",
    title: "اختبر حمضتك",
    content:
      "تعرف على أمعائك بدقة! يمكن الحصول على معلومات مفصلة عن صحتك الهضمية من خلال اختبار الحموضة. هذا الاختبار يساعدك على فهم جسمك بشكل أفضل.",
    image: "/placeholder.svg?height=400&width=600",
    likes: 12,
    comments: 3,
    shares: 2,
  },
  {
    id: 2,
    author: "Osama Badandy",
    authorImage: "",
    time: "منذ أسبوعين",
    category: "الابتكار_التفكير_الإبداعي",
    title: "10 اقتباسات تلهموس منهج",
    content:
      "كلمة واحدة في تعليقاتك أو إشارة لنعرف من هم الأشخاص الذين يلهمونك. دعونا نتشارك مصادر الإلهام ونبني مجتمعاً من المبدعين.",
    image: "/placeholder.svg?height=400&width=600",
    likes: 25,
    comments: 8,
    shares: 5,
  },
  {
    id: 3,
    author: "Mona Taher",
    authorImage: "",
    time: "منذ 3 أيام",
    category: "الابتكار_التفكير_الإبداعي",
    title: "شهادة محترف التفكير التصميمي",
    content:
      "الفرق بين من يمتلك شهادة محترف التفكير التصميمي (CDTP) ومن لا يمتلكها كبير جداً. محترف التفكير التصميمي المعتمد يعمل بمنهجية احترافية.",
    image: "",
    likes: 18,
    comments: 5,
    shares: 3,
  },
  {
    id: 4,
    author: "Osama Badandy",
    authorImage: "",
    time: "منذ شهر",
    category: "الابتكار_التفكير_الإبداعي",
    title: "6 أسباب تجعلك لا تكون مذهلاً",
    content:
      "الذكاء لا يساعد بالضرورة في أن تكون مبدعاً. أن تكون مبتكراً ليس موهبة، بل ثمارها موهبة تظهر بالعمل والتدريب. هذه 6 أسباب تعيقك عن أن تكون مذهلاً.",
    image: "/placeholder.svg?height=400&width=600",
    likes: 42,
    comments: 15,
    shares: 12,
  },
]

export function PostsFeed() {
  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <Card className="p-6 floating-card smooth-hover bg-gradient-to-br from-primary/10 via-accent/5 to-background border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">مرحباً في مجتمع إنوفولوجيا</h2>
            <p className="text-muted-foreground">شارك أفكارك، تعلم من الخبراء، وكن جزءاً من مجتمع المبدعين</p>
          </div>
          <CreatePostModal>
            <Button className="gap-2 smooth-hover">
              <MessageCircle className="w-4 h-4" />
              منشور جديد
            </Button>
          </CreatePostModal>
        </div>
      </Card>

      {/* Posts */}
      {SAMPLE_POSTS.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

function PostCard({ post }: { post: (typeof SAMPLE_POSTS)[0] }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [likes, setLikes] = useState(post.likes)

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setLiked(!liked)
  }

  return (
    <Card className="overflow-hidden floating-card smooth-hover border-border/50">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 ring-2 ring-primary/20">
              <AvatarImage src={post.authorImage || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
                {post.author[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{post.author}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{post.time}</span>
                <span>•</span>
                <Badge variant="secondary" className="text-xs px-2 py-0">
                  {post.category}
                </Badge>
              </div>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="smooth-hover">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>حفظ المنشور</DropdownMenuItem>
              <DropdownMenuItem>نسخ الرابط</DropdownMenuItem>
              <DropdownMenuItem>إبلاغ</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <h4 className="text-lg font-bold mb-2">{post.title}</h4>
        <p className="text-muted-foreground mb-4 leading-relaxed">{post.content}</p>

        {post.image && (
          <div className="mb-4 rounded-lg overflow-hidden -mx-6 md:mx-0">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-64 object-cover" />
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={cn("gap-2 smooth-hover", liked && "text-red-500")}
            >
              <Heart className={cn("w-5 h-5", liked && "fill-current")} />
              <span className="font-semibold">{likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 smooth-hover">
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold">{post.comments}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 smooth-hover">
              <Share2 className="w-5 h-5" />
              <span className="font-semibold">{post.shares}</span>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSaved(!saved)}
            className={cn("smooth-hover", saved && "text-primary")}
          >
            <Bookmark className={cn("w-5 h-5", saved && "fill-current")} />
          </Button>
        </div>
      </div>
    </Card>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

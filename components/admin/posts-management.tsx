"use client"

import { useState } from "react"
import { FileText, Search, Filter, MoreVertical, Eye, Edit, Trash2, Flag, CheckCircle, XCircle } from "lucide-react"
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

export function PostsManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  const posts = [
    {
      id: 1,
      title: "10 استراتيجيات لتطوير سويتك",
      author: "أسامة بدندي",
      category: "الابتكار التطبيقي",
      status: "منشور",
      likes: 45,
      comments: 12,
      date: "2024-12-25",
    },
    {
      id: 2,
      title: "شهادة محترف التفكير التصميمي",
      author: "منى طاهر",
      category: "الابتكار التطبيقي",
      status: "منشور",
      likes: 89,
      comments: 23,
      date: "2024-12-24",
    },
    {
      id: 3,
      title: "6 أسباب تجعلك لن تكون مذهلا",
      author: "مريم هنداوي",
      category: "الابتكار التطبيقي",
      status: "قيد المراجعة",
      likes: 34,
      comments: 8,
      date: "2024-12-23",
    },
    {
      id: 4,
      title: "شهادة استراتيجي الابتكار المعتمد",
      author: "أسامة بدندي",
      category: "الابتكار التطبيقي",
      status: "منشور",
      likes: 67,
      comments: 15,
      date: "2024-12-22",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            إدارة المنشورات
          </h1>
          <p className="text-muted-foreground">مراجعة وإدارة جميع منشورات المنصة</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">856</p>
              <p className="text-sm text-muted-foreground">إجمالي المنشورات</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-green-500 to-green-700">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">789</p>
              <p className="text-sm text-muted-foreground">منشورات منشورة</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700">
              <Flag className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">34</p>
              <p className="text-sm text-muted-foreground">قيد المراجعة</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-red-500 to-red-700">
              <XCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">33</p>
              <p className="text-sm text-muted-foreground">منشورات محذوفة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="البحث في المنشورات..."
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

        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="p-4 bg-primary/5 rounded-lg border border-primary/10 hover:border-primary/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="h-8 w-8 ring-2 ring-primary/30">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">
                        {post.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{post.date}</p>
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{post.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="px-2 py-1 bg-primary/20 rounded-full text-xs">{post.category}</span>
                    <span>{post.likes} إعجاب</span>
                    <span>{post.comments} تعليق</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        post.status === "منشور" ? "bg-green-500/20 text-green-400" : "bg-orange-500/20 text-orange-400"
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card/95 backdrop-blur-lg border-primary/20">
                    <DropdownMenuItem className="gap-2">
                      <Eye className="h-4 w-4" />
                      عرض
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Edit className="h-4 w-4" />
                      تعديل
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="gap-2 text-destructive">
                      <Trash2 className="h-4 w-4" />
                      حذف
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

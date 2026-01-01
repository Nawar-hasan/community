"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Save } from "lucide-react"

export function ProfileModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState("Osama Badandy")
  const [bio, setBio] = useState("")
  const [avatar, setAvatar] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Profile updated:", { name, bio, avatar })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">إكمال الملف الشخصي</DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            المجتمعات تبدو غريبة بدون وجوه وأسماء. الملفات الشخصية تبني الثقة وتشجع التواصل مع الآخرين
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="w-32 h-32 ring-4 ring-primary/20">
                <AvatarImage src={avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-4xl font-bold">
                  {name[0]}
                </AvatarFallback>
              </Avatar>
              <Button type="button" size="icon" className="absolute bottom-0 left-0 rounded-full w-10 h-10 shadow-lg">
                <Camera className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              ارفع صورة بصيغة SVG, PNG, JPG, JPEG, WEBP, ICO
              <br />
              نسبة الأبعاد الموصى بها 1:1
            </p>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="profile-name">الاسم الكامل *</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="أدخل اسمك الكامل"
              required
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">نبذة عنك (اختياري)</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="أخبرنا عن نفسك..."
              rows={4}
              maxLength={200}
            />
            <p className="text-xs text-muted-foreground text-left">{bio.length} / 200</p>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full gap-2" size="lg">
            <Save className="w-5 h-5" />
            حفظ الملف الشخصي
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

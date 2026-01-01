"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { PostsFeed } from "@/components/posts-feed"
import { FloatingActions } from "@/components/floating-actions"
import { LeaderboardPage } from "@/components/pages/leaderboard-page"
import { MembersPage } from "@/components/pages/members-page"
import { EventsPage } from "@/components/pages/events-page"
import { LearningPage } from "@/components/pages/learning-page"
import { DiscussionPage } from "@/components/pages/discussion-page"
import Image from "next/image"

export default function Home() {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="min-h-screen plasma-bg">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 md:mr-64">
          <div className="max-w-4xl mx-auto">
            {activeTab === "home" && <PostsFeed />}
            {activeTab === "about" && <AboutPage />}
            {activeTab === "members" && <MembersPage />}
            {activeTab === "leaderboard" && <LeaderboardPage />}
            {activeTab === "events" && <EventsPage />}
            {activeTab === "learning" && <LearningPage />}
            {activeTab === "discussion" && <DiscussionPage />}
          </div>
        </main>
      </div>

      <FloatingActions />
    </div>
  )
}

// About Page Component
function AboutPage() {
  return (
    <div className="space-y-6">
      <div className="p-12 bg-card/60 backdrop-blur-lg rounded-xl text-center floating-card border border-primary/20">
        <div className="mx-auto mb-8 flex items-center justify-center">
          <Image
            src="/logo-novologia.png"
            alt="Novologia Logo"
            width={400}
            height={100}
            className="object-contain"
            priority
          />
        </div>
        <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
          منصة المبدعين والمبتكرين
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg mb-8">
          منصة مجتمع رقمي للمبدعين والمبتكرين في العالم العربي. نهدف إلى بناء مجتمع من المبدعين الذين يؤمنون أن الأفكار
          تغير الواقع.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
            <h3 className="text-xl font-bold mb-3 text-primary">رؤيتنا</h3>
            <p className="text-muted-foreground text-sm">
              أن نكون الوجهة الأولى لكل من يسعى للتفكير المختلف وصناعة التغيير
            </p>
          </div>
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
            <h3 className="text-xl font-bold mb-3 text-primary">رسالتنا</h3>
            <p className="text-muted-foreground text-sm">
              أن نكون الشرارة التي توقظ الإبداع بداخلك وتمنحك الأدوات والبيئة لتحقيق شغفك
            </p>
          </div>
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
            <h3 className="text-xl font-bold mb-3 text-primary">قيمنا</h3>
            <p className="text-muted-foreground text-sm">الابتكار، التعاون، التميز، والتفكير خارج الصندوق</p>
          </div>
        </div>
      </div>
    </div>
  )
}

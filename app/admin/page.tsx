"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { DashboardOverview } from "@/components/admin/dashboard-overview"
import { MembersManagement } from "@/components/admin/members-management"
import { PostsManagement } from "@/components/admin/posts-management"
import { RolesManagement } from "@/components/admin/roles-management"
import { SubscriptionsManagement } from "@/components/admin/subscriptions-management"
import { ContentManagement } from "@/components/admin/content-management"
import { AnalyticsPage } from "@/components/admin/analytics-page"
import { ThemeSettings } from "@/components/admin/theme-settings"

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("overview")

  return (
    <div className="min-h-screen plasma-bg">
      <AdminHeader />

      <div className="flex min-h-[calc(100vh-4rem)]">
        <AdminSidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* المحتوى الرئيسي مع padding من جهة اليمين لمنع التداخل مع السايدبار */}
        <main className="flex-1 pr-64 p-6 pt-8">
          <div className="max-w-7xl mx-auto">
            {activeSection === "overview" && <DashboardOverview />}
            {activeSection === "members" && <MembersManagement />}
            {activeSection === "posts" && <PostsManagement />}
            {activeSection === "roles" && <RolesManagement />}
            {activeSection === "subscriptions" && <SubscriptionsManagement />}
            {activeSection === "content" && <ContentManagement />}
            {activeSection === "analytics" && <AnalyticsPage />}
            {activeSection === "theme" && <ThemeSettings />}
          </div>
        </main>
      </div>
    </div>
  )
}

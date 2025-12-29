"use client"

import { useState } from "react"
import { ThemeProvider } from "@/lib/theme-context"
import { Navigation } from "@/components/navigation"
import { AuthPage } from "@/components/auth-page"
import { Dashboard } from "@/app/user/components/dashboard"
import { ComicDetail } from "@/app/user/components/comic-detail"
import { ReaderView } from "@/app/user/components/reader-view"
import { SubscriptionPage } from "@/app/user/components/subscription-page"
import { UserProfile } from "@/app/user/components/user-profile"

export default function GuestHome() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [currentPage, setCurrentPage] = useState("home")

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    setCurrentPage("home")
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentPage("login")
  }

  return (
    <ThemeProvider>
      {!isAuthenticated ? (
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      ) : (
        <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
          <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

          {/* Page Content */}
          <div className="flex-1 overflow-auto">
            {currentPage === "home" && <Dashboard />}
            {currentPage === "explore" && <ComicDetail onBack={() => setCurrentPage("home")} />}
            {currentPage === "reader" && <ReaderView onBack={() => setCurrentPage("explore")} />}
            {currentPage === "bookmarks" && <SubscriptionPage onNavigate={handleNavigate} />}
            {currentPage === "profile" && <UserProfile onNavigate={handleNavigate} onLogout={handleLogout} />}
          </div>
        </div>
      )}
    </ThemeProvider>
  )
}

"use client"

import { useState } from "react"
import { BookOpen, Bookmark, Settings, Crown, Calendar, LogOut, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { useTheme } from "@/lib/theme-context"

interface UserProfileProps {
  onNavigate?: (page: string) => void
  onLogout?: () => void
}

export function UserProfile({ onNavigate, onLogout }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<"history" | "bookmarks" | "settings">("history")
  const { isDark, toggleTheme } = useTheme()

  const user = {
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    avatar: "/diverse-user-avatars.png",
    subscription: "Premium",
    joinDate: "Jan 15, 2024",
    stats: {
      comicsRead: 47,
      daysActive: 234,
      hoursReading: 156,
    },
  }

  const readingHistory = [
    {
      id: 1,
      title: "Mystic Realms",
      lastRead: "Ch. 142",
      progress: 91,
      image: "/fantasy-manga-cover-1.jpg",
      lastReadDate: "2 hours ago",
    },
    {
      id: 2,
      title: "Hearts Entwined",
      lastRead: "Ch. 87",
      progress: 98,
      image: "/romance-manga-cover-1.jpg",
      lastReadDate: "1 day ago",
    },
    {
      id: 3,
      title: "Cyber Void",
      lastRead: "Ch. 120",
      progress: 97,
      image: "/cyberpunk-manga-cover-1.jpg",
      lastReadDate: "3 days ago",
    },
    {
      id: 4,
      title: "Dragon's Legacy",
      lastRead: "Ch. 205",
      progress: 97,
      image: "/action-manga-cover-1.jpg",
      lastReadDate: "1 week ago",
    },
  ]

  const bookmarks = [
    {
      id: 1,
      title: "Silent Whispers",
      image: "/mystery-manga-cover-1.jpg",
      rating: 4.5,
      chapters: 67,
    },
    {
      id: 2,
      title: "Beyond Stars",
      image: "/sci-fi-manga-cover-1.jpg",
      rating: 4.8,
      chapters: 45,
    },
    {
      id: 3,
      title: "Ancient Mysteries",
      image: "/placeholder.svg",
      rating: 4.3,
      chapters: 89,
    },
    {
      id: 4,
      title: "Digital Dreams",
      image: "/placeholder.svg",
      rating: 4.6,
      chapters: 56,
    },
  ]

  const settingsOptions = [
    { label: "Email Address", value: user.email, icon: "📧" },
    { label: "Phone Number", value: "Not set", icon: "📱" },
    { label: "Notification Settings", value: "Enabled", icon: "🔔" },
    { label: "Privacy Settings", value: "Public", icon: "🔒" },
  ]

  return (
    <main className="md:ml-64 md:pt-0 pt-16 pb-24 md:pb-8">
      <div className="p-6 md:p-12 max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
            {/* Avatar */}
            <Avatar className="w-24 h-24 bg-secondary">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-foreground">{user.name}</h1>
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold flex items-center gap-1">
                  <Crown size={14} />
                  {user.subscription}
                </span>
              </div>
              <p className="text-muted-foreground mb-4">{user.email}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  Joined {user.joinDate}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" className="bg-background border-border hover:bg-secondary">
                Edit Profile
              </Button>
              <Button
                onClick={onLogout}
                variant="outline"
                className="bg-background border-border hover:bg-secondary text-destructive"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-card p-4 text-center">
              <p className="text-muted-foreground text-sm mb-2">Comics Read</p>
              <p className="text-3xl font-bold text-foreground">{user.stats.comicsRead}</p>
            </Card>
            <Card className="bg-card p-4 text-center">
              <p className="text-muted-foreground text-sm mb-2">Days Active</p>
              <p className="text-3xl font-bold text-foreground">{user.stats.daysActive}</p>
            </Card>
            <Card className="bg-card p-4 text-center">
              <p className="text-muted-foreground text-sm mb-2">Hours Reading</p>
              <p className="text-3xl font-bold text-foreground">{user.stats.hoursReading}</p>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border overflow-x-auto">
          {[
            { id: "history", label: "Reading History", icon: BookOpen },
            { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "history" && (
          <div className="space-y-4">
            {readingHistory.map((comic) => (
              <Card key={comic.id} className="bg-card p-4 hover:shadow-lg transition-shadow flex gap-4">
                <img
                  src={comic.image || "/placeholder.svg"}
                  alt={comic.title}
                  className="w-20 h-28 object-cover rounded"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{comic.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{comic.lastRead}</p>
                    <p className="text-xs text-muted-foreground">Last read {comic.lastReadDate}</p>
                  </div>

                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-full rounded-full transition-all"
                      style={{ width: `${comic.progress}%` }}
                    ></div>
                  </div>
                </div>

                <Button className="ml-auto bg-primary text-primary-foreground hover:bg-primary/90">Continue</Button>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "bookmarks" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bookmarks.map((comic) => (
              <Card key={comic.id} className="bg-card overflow-hidden hover:shadow-lg transition-shadow">
                <img src={comic.image || "/placeholder.svg"} alt={comic.title} className="w-full h-48 object-cover" />

                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground line-clamp-2 mb-2">{comic.title}</h3>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">{comic.chapters} chapters</span>
                    <span className="flex items-center gap-1 text-yellow-500 text-sm">⭐ {comic.rating}</span>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm">Read</Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-2xl space-y-6">
            {/* Account Settings */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Account Settings</h3>
              <div className="space-y-3">
                {settingsOptions.map((option) => (
                  <Card
                    key={option.label}
                    className="bg-card p-4 flex items-center justify-between hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{option.icon}</span>
                      <div>
                        <p className="font-medium text-foreground">{option.label}</p>
                        <p className="text-sm text-muted-foreground">{option.value}</p>
                      </div>
                    </div>
                    <MoreVertical size={18} className="text-muted-foreground" />
                  </Card>
                ))}
              </div>
            </div>

            {/* Theme Settings */}
            <Card className="bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Dark Mode</h4>
                  <p className="text-sm text-muted-foreground">{isDark ? "Dark mode is enabled" : "Light mode is currently active"}</p>
                </div>
                <Button
                  onClick={toggleTheme}
                  variant={isDark ? "default" : "outline"}
                  className={isDark ? "bg-primary" : "bg-background border-border hover:bg-secondary"}
                >
                  {isDark ? "On" : "Off"}
                </Button>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="bg-destructive/10 border border-destructive p-6">
              <h4 className="font-semibold text-destructive mb-2">Delete Account</h4>
              <p className="text-sm text-destructive/80 mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete Account</Button>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}

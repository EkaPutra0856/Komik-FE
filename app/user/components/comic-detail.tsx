"use client"

import { useState } from "react"
import { Star, BookOpen, Calendar, User, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChapterList } from "@/components/chapter-list"

interface ComicDetailProps {
  onBack: () => void
}

export function ComicDetail({ onBack }: ComicDetailProps) {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)

  const comic = {
    title: "Mystic Realms",
    author: "Takeshi Yamamoto",
    rating: 4.8,
    status: "Ongoing",
    synopsis:
      "In a world where magic and technology collide, a young protagonist discovers an ancient power within themselves. Join them on an epic journey to uncover the secrets of the Mystic Realms and save a world on the brink of destruction. With stunning artwork and deep character development, this series will keep you on the edge of your seat.",
    cover: "/fantasy-manga-cover-1.jpg",
    genres: ["Fantasy", "Action", "Adventure"],
    chapters: 156,
    readers: "2.3M",
  }

  const chapters = Array.from({ length: 20 }, (_, i) => ({
    id: 156 - i,
    title: `Chapter ${156 - i}: ${["The Awakening", "Shadows Emerge", "A New Beginning", "Destiny Calls"][i % 4]}`,
    date: `${Math.floor(i / 3) + 1} days ago`,
    isPremium: i < 2,
  }))

  return (
    <main className="md:ml-64 md:pt-0 pt-16 pb-24 md:pb-8">
      {/* Back Button */}
      <div className="p-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
      </div>

      {/* Hero Section with Blurred Background */}
      <div className="relative h-96 overflow-hidden mb-8">
        <img
          src={comic.cover || "/placeholder.svg"}
          alt={comic.title}
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/50 to-transparent"></div>

        {/* Content */}
        <div className="relative h-full flex items-center px-6 md:px-12">
          <div className="flex gap-8 max-w-4xl">
            {/* Cover Image */}
            <div className="hidden sm:block shrink-0">
              <img
                src={comic.cover || "/placeholder.svg"}
                alt={comic.title}
                className="w-48 h-72 object-cover rounded-lg shadow-2xl"
              />
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{comic.title}</h1>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-muted-foreground" />
                  <span className="text-foreground">{comic.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-yellow-500" fill="currentColor" />
                  <span className="text-foreground">{comic.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-muted-foreground" />
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold">
                    {comic.status}
                  </span>
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <BookOpen size={20} />
                  Start Reading
                </Button>
                <Button variant="outline" className="border-border hover:bg-secondary bg-transparent">
                  Add to Bookmarks
                </Button>
              </div>

              {/* Genre Tags */}
              <div className="flex gap-2 flex-wrap">
                {comic.genres.map((genre) => (
                  <span key={genre} className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Synopsis Section */}
      <div className="px-6 md:px-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Synopsis and Stats */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-4">Synopsis</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{comic.synopsis}</p>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-card p-4">
                <p className="text-muted-foreground text-sm mb-1">Total Chapters</p>
                <p className="text-2xl font-bold text-foreground">{comic.chapters}</p>
              </Card>
              <Card className="bg-card p-4">
                <p className="text-muted-foreground text-sm mb-1">Total Readers</p>
                <p className="text-2xl font-bold text-foreground">{comic.readers}</p>
              </Card>
            </div>
          </div>

          {/* Side Panel */}
          <div className="md:col-span-1">
            <Card className="bg-card p-6 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Author</p>
                  <p className="text-foreground font-semibold">{comic.author}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className="text-foreground font-semibold">{comic.status}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Rating</p>
                  <div className="flex items-center gap-2 text-yellow-500">
                    <span className="text-lg font-bold">{comic.rating}</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Chapter List */}
      <div className="px-6 md:px-12">
        <ChapterList chapters={chapters} onSelectChapter={setSelectedChapter} />
      </div>
    </main>
  )
}

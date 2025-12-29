"use client"

import { Clock, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const latestUpdates = [
  {
    id: 1,
    title: "Mystic Realms",
    chapter: "Ch. 156",
    image: "/fantasy-manga-cover-1.jpg",
    rating: 4.8,
    updated: "2 hours ago",
  },
  {
    id: 2,
    title: "Hearts Entwined",
    chapter: "Ch. 89",
    image: "/romance-manga-cover-1.jpg",
    rating: 4.6,
    updated: "5 hours ago",
  },
  {
    id: 3,
    title: "Cyber Void",
    chapter: "Ch. 124",
    image: "/cyberpunk-manga-cover-1.jpg",
    rating: 4.9,
    updated: "1 day ago",
  },
  {
    id: 4,
    title: "Dragon's Legacy",
    chapter: "Ch. 212",
    image: "/action-manga-cover-1.jpg",
    rating: 4.7,
    updated: "1 day ago",
  },
  {
    id: 5,
    title: "Silent Whispers",
    chapter: "Ch. 67",
    image: "/mystery-manga-cover-1.jpg",
    rating: 4.5,
    updated: "3 days ago",
  },
  {
    id: 6,
    title: "Beyond Stars",
    chapter: "Ch. 45",
    image: "/sci-fi-manga-cover-1.jpg",
    rating: 4.8,
    updated: "3 days ago",
  },
]

export function LatestUpdates() {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-foreground mb-6">Latest Updates</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestUpdates.map((comic) => (
          <Card key={comic.id} className="bg-card overflow-hidden hover:shadow-lg transition-shadow">
            <img src={comic.image || "/placeholder.svg"} alt={comic.title} className="w-full h-48 object-cover" />

            <div className="p-4">
              <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2">{comic.title}</h3>

              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-muted-foreground">{comic.chapter}</span>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span>{comic.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Clock size={14} />
                <span>{comic.updated}</span>
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Read</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

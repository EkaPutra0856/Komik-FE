"use client"

import { ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"

const trendingComics = [
  { id: 1, title: "Mystic Realms", image: "/fantasy-manga-cover-1.jpg" },
  { id: 2, title: "Hearts Entwined", image: "/romance-manga-cover-1.jpg" },
  { id: 3, title: "Cyber Void", image: "/cyberpunk-manga-cover-1.jpg" },
  { id: 4, title: "Dragon's Legacy", image: "/action-manga-cover-1.jpg" },
  { id: 5, title: "Silent Whispers", image: "/mystery-manga-cover-1.jpg" },
  { id: 6, title: "Beyond Stars", image: "/sci-fi-manga-cover-1.jpg" },
]

export function TrendingComics() {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Trending Now</h2>
        <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
          View All <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {trendingComics.map((comic) => (
          <Card key={comic.id} className="shrink-0 bg-card hover:shadow-lg transition-shadow cursor-pointer">
            <img
              src={comic.image || "/placeholder.svg"}
              alt={comic.title}
              className="w-full h-60 object-cover rounded-t-lg"
            />
            <div className="p-3">
              <p className="text-sm font-semibold text-card-foreground line-clamp-2">{comic.title}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

const featuredComics = [
  {
    id: 1,
    title: "Eternal Echoes",
    image: "/epic-fantasy-manga-hero-dark.jpg",
    rating: 4.8,
  },
  {
    id: 2,
    title: "Shadow Chronicles",
    image: "/dark-mystery-manga-cover.jpg",
    rating: 4.9,
  },
  {
    id: 3,
    title: "Nova Rising",
    image: "/sci-fi-manga-space-adventure.jpg",
    rating: 4.7,
  },
]

export function Carousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredComics.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % featuredComics.length)
  const prev = () => setCurrent((prev) => (prev - 1 + featuredComics.length) % featuredComics.length)

  return (
    <div className="relative h-96 rounded-xl overflow-hidden bg-secondary mb-8">
      {/* Carousel Images */}
      <div className="relative h-full">
        {featuredComics.map((comic, index) => (
          <div
            key={comic.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={comic.image || "/placeholder.svg"} alt={comic.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-background to-transparent"></div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">{featuredComics[current].title}</h2>
        <p className="text-white mb-4 flex items-center gap-2">⭐ {featuredComics[current].rating} rating</p>
        <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
          <Play size={20} />
          Read Now
        </Button>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-40 hover:bg-opacity-60 rounded-full transition-all"
      >
        <ChevronLeft className="text-white" size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-40 hover:bg-opacity-60 rounded-full transition-all"
      >
        <ChevronRight className="text-white" size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {featuredComics.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === current ? "bg-white w-6" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

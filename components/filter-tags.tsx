"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const genres = ["All", "Action", "Romance", "Fantasy", "Comedy", "Mystery", "Sci-Fi", "Horror", "Slice of Life"]

export function FilterTags() {
  const [selected, setSelected] = useState("All")

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {genres.map((genre) => (
        <Button
          key={genre}
          onClick={() => setSelected(genre)}
          variant={selected === genre ? "default" : "outline"}
          className={`rounded-full ${
            selected === genre
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-background border-border text-foreground hover:bg-secondary"
          }`}
        >
          {genre}
        </Button>
      ))}
    </div>
  )
}

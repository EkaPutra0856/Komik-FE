"use client"

import { BookOpen, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Chapter {
  id: number
  title: string
  date: string
  isPremium?: boolean
}

interface ChapterListProps {
  chapters: Chapter[]
  onSelectChapter: (id: number) => void
}

export function ChapterList({ chapters, onSelectChapter }: ChapterListProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Chapter List</h2>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {chapters.map((chapter) => (
          <Card
            key={chapter.id}
            className="bg-card p-4 hover:bg-secondary transition-colors cursor-pointer flex items-center justify-between group"
            onClick={() => onSelectChapter(chapter.id)}
          >
            <div className="flex-1">
              <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                {chapter.title}
              </h3>
              <p className="text-sm text-muted-foreground">{chapter.date}</p>
            </div>

            {chapter.isPremium ? (
              <div className="flex items-center gap-2 ml-4">
                <Lock size={18} className="text-muted-foreground" />
                <span className="text-xs font-semibold text-muted-foreground">Premium</span>
              </div>
            ) : (
              <Button
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectChapter(chapter.id)
                }}
                className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <BookOpen size={16} />
                <span className="hidden sm:inline">Read</span>
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}

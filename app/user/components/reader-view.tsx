"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown, Settings, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ReaderContent } from "@/app/user/components/reader-content"

interface ReaderViewProps {
  onBack: () => void
}

export function ReaderView({ onBack }: ReaderViewProps) {
  const [showControls, setShowControls] = useState(true)
  const [chapter, setChapter] = useState(45)
  const [brightness, setBrightness] = useState(100)
  const [pageMode, setPageMode] = useState<"vertical" | "horizontal">("vertical")

  const totalChapters = 156
  const chapters = Array.from({ length: totalChapters }, (_, i) => ({
    id: totalChapters - i,
    title: `Chapter ${totalChapters - i}`,
  }))

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Sticky Top Bar */}
      {showControls && (
        <div className="sticky top-0 z-50 bg-card border-b border-border shadow-md animate-in fade-in duration-200">
          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Back</span>
            </button>

            <div className="flex items-center gap-2 flex-1 justify-center mx-4">
              <select
                value={chapter}
                onChange={(e) => setChapter(Number.parseInt(e.target.value))}
                className="px-3 py-2 bg-secondary text-foreground rounded-lg border border-border hover:bg-secondary/80 transition-colors cursor-pointer"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowControls(false)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <Settings size={20} className="text-muted-foreground" />
            </button>
          </div>

          {/* Settings Panel */}
          <div className="px-4 md:px-8 py-4 bg-secondary/50 border-t border-border space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Brightness</label>
              <input
                type="range"
                min="50"
                max="150"
                value={brightness}
                onChange={(e) => setBrightness(Number.parseInt(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-muted-foreground mt-1">{brightness}%</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Reading Mode</label>
              <div className="flex gap-2">
                <Button
                  variant={pageMode === "vertical" ? "default" : "outline"}
                  onClick={() => setPageMode("vertical")}
                  className={`flex-1 ${
                    pageMode === "vertical"
                      ? "bg-primary text-primary-foreground"
                      : "bg-background border-border hover:bg-secondary"
                  }`}
                >
                  Vertical
                </Button>
                <Button
                  variant={pageMode === "horizontal" ? "default" : "outline"}
                  onClick={() => setPageMode("horizontal")}
                  className={`flex-1 ${
                    pageMode === "horizontal"
                      ? "bg-primary text-primary-foreground"
                      : "bg-background border-border hover:bg-secondary"
                  }`}
                >
                  Horizontal
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div
        className="flex-1 overflow-auto flex items-center justify-center"
        style={{ filter: `brightness(${brightness}%)` }}
      >
        <ReaderContent mode={pageMode} chapter={chapter} />
      </div>

      {/* Floating Navigation Buttons */}
      {!showControls && (
        <button
          onClick={() => setShowControls(true)}
          className="fixed top-1/2 left-4 -translate-y-1/2 p-3 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full shadow-lg transition-all animate-in fade-in"
        >
          <ChevronUp size={24} />
        </button>
      )}

      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <button
          onClick={() => setChapter(Math.max(1, chapter - 1))}
          className="p-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg transition-all hover:shadow-xl"
        >
          <ChevronUp size={24} />
        </button>
        <button
          onClick={() => setChapter(Math.min(totalChapters, chapter + 1))}
          className="p-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg transition-all hover:shadow-xl"
        >
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Show Controls Button */}
      {!showControls && (
        <button
          onClick={() => setShowControls(true)}
          className="fixed bottom-24 right-6 p-3 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full shadow-lg transition-all animate-in fade-in z-40"
        >
          <Settings size={24} />
        </button>
      )}
    </div>
  )
}

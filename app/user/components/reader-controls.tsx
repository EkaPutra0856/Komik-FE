"use client"

interface ReaderControlsProps {
  chapter: number
  brightness: number
  pageMode: "vertical" | "horizontal"
  onChapterChange: (chapter: number) => void
  onBrightnessChange: (brightness: number) => void
  onPageModeChange: (mode: "vertical" | "horizontal") => void
}

export function ReaderControls({
  chapter,
  brightness,
  pageMode,
  onChapterChange,
  onBrightnessChange,
  onPageModeChange,
}: ReaderControlsProps) {
  return (
    <div className="bg-card border-b border-border p-4 space-y-4">
      <div>
        <label className="block text-sm font-semibold mb-2">Chapter: {chapter}</label>
        <input
          type="range"
          min="1"
          max="156"
          value={chapter}
          onChange={(e) => onChapterChange(Number.parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Brightness: {brightness}%</label>
        <input
          type="range"
          min="50"
          max="150"
          value={brightness}
          onChange={(e) => onBrightnessChange(Number.parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Reading Mode</label>
        <div className="flex gap-2">
          <button
            onClick={() => onPageModeChange("vertical")}
            className={`flex-1 py-2 rounded transition-colors ${
              pageMode === "vertical" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}
          >
            Vertical
          </button>
          <button
            onClick={() => onPageModeChange("horizontal")}
            className={`flex-1 py-2 rounded transition-colors ${
              pageMode === "horizontal" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}
          >
            Horizontal
          </button>
        </div>
      </div>
    </div>
  )
}

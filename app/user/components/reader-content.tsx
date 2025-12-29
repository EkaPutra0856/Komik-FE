"use client"

interface ReaderContentProps {
  mode: "vertical" | "horizontal"
  chapter: number
}

export function ReaderContent({ mode, chapter }: ReaderContentProps) {
  const pages = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    image: "/placeholder.svg",
    alt: `Chapter ${chapter} - Page ${i + 1}`,
  }))

  if (mode === "vertical") {
    return (
      <div className="w-full max-w-3xl mx-auto py-8 px-4 space-y-4">
        {pages.map((page) => (
          <div key={page.id} className="flex justify-center">
            <img
              src={page.image || "/placeholder.svg"}
              alt={page.alt}
              className="w-full max-h-screen object-contain rounded-lg shadow-lg bg-secondary"
            />
          </div>
        ))}
      </div>
    )
  }

  // Horizontal (Page by Page) Mode
  return (
    <div className="w-full h-full flex items-center justify-center">
      <img
        src={pages[0].image || "/placeholder.svg"}
        alt={pages[0].alt}
        className="max-w-full max-h-screen object-contain shadow-lg"
      />
    </div>
  )
}

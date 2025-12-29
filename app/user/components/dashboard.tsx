"use client"

import { Carousel } from "@/components/carousel"
import { FilterTags } from "@/components/filter-tags"
import { TrendingComics } from "@/components/trending-comics"
import { LatestUpdates } from "@/components/latest-updates"

export function Dashboard() {
  return (
    <main className="md:ml-64 md:pt-0 pt-16 pb-24 md:pb-8">
      <div className="p-6 sm:p-8">
        {/* Hero Section */}
        <Carousel />

        {/* Genre Filter */}
        <FilterTags />

        {/* Trending Section */}
        <TrendingComics />

        {/* Latest Updates Section */}
        <LatestUpdates />
      </div>
    </main>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { X, ChevronLeft, ChevronRight, ZoomIn, Heart } from "lucide-react"

const galleryCategories = ["全部", "楷书", "行书", "草书", "隶书", "篆书", "学员作品"]

const artworks = [
  {
    id: 1,
    title: "观沧海",
    artist: "王墨轩",
    category: "行书",
    year: "2024",
    description: "曹操《观沧海》全文书写，气势磅礴",
    image: "/chinese-calligraphy-artwork-xing-shu-running-scrip.jpg",
    likes: 328,
  },
  {
    id: 2,
    title: "心经",
    artist: "陈雅韵",
    category: "楷书",
    year: "2023",
    description: "《般若波罗蜜多心经》小楷全文",
    image: "/placeholder.svg?height=400&width=600",
    likes: 456,
  },
  {
    id: 3,
    title: "兰亭序节选",
    artist: "林逸风",
    category: "行书",
    year: "2024",
    description: "临王羲之《兰亭序》精选段落",
    image: "/placeholder.svg?height=500&width=400",
    likes: 521,
  },
  {
    id: 4,
    title: "静夜思",
    artist: "李明（学员）",
    category: "学员作品",
    year: "2024",
    description: "初学三个月作品，楷书《静夜思》",
    image: "/placeholder.svg?height=400&width=300",
    likes: 89,
  },
  {
    id: 5,
    title: "龙腾四海",
    artist: "王墨轩",
    category: "草书",
    year: "2023",
    description: "狂草作品，笔势飞动如龙",
    image: "/placeholder.svg?height=600&width=400",
    likes: 412,
  },
  {
    id: 6,
    title: "曹全碑临本",
    artist: "陈雅韵",
    category: "隶书",
    year: "2024",
    description: "东汉《曹全碑》精选临摹",
    image: "/placeholder.svg?height=400&width=500",
    likes: 267,
  },
  {
    id: 7,
    title: "福寿双全",
    artist: "林逸风",
    category: "篆书",
    year: "2024",
    description: "篆书双字作品，寓意吉祥",
    image: "/placeholder.svg?height=400&width=400",
    likes: 198,
  },
  {
    id: 8,
    title: "春江花月夜",
    artist: "张雪（学员）",
    category: "学员作品",
    year: "2024",
    description: "学习一年作品，行书《春江花月夜》节选",
    image: "/placeholder.svg?height=500&width=400",
    likes: 156,
  },
  {
    id: 9,
    title: "道法自然",
    artist: "王墨轩",
    category: "楷书",
    year: "2023",
    description: "四字箴言，端庄大气",
    image: "/placeholder.svg?height=300&width=600",
    likes: 345,
  },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [selectedArtwork, setSelectedArtwork] = useState<(typeof artworks)[0] | null>(null)
  const [likedArtworks, setLikedArtworks] = useState<number[]>([])

  const filteredArtworks =
    selectedCategory === "全部" ? artworks : artworks.filter((artwork) => artwork.category === selectedCategory)

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setLikedArtworks((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const navigateArtwork = (direction: "prev" | "next") => {
    if (!selectedArtwork) return
    const currentIndex = filteredArtworks.findIndex((a) => a.id === selectedArtwork.id)
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % filteredArtworks.length
        : (currentIndex - 1 + filteredArtworks.length) % filteredArtworks.length
    setSelectedArtwork(filteredArtworks[newIndex])
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-primary tracking-widest mb-4">GALLERY</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">作品展廊</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            欣赏名师与学员的书法佳作，感受笔墨间的艺术魅力
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-6 mb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid - Masonry Style */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredArtworks.map((artwork) => (
              <div
                key={artwork.id}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setSelectedArtwork(artwork)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-card border border-border">
                  <img
                    src={artwork.image || "/placeholder.svg"}
                    alt={artwork.title}
                    className="w-full transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="text-card opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10" />
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={(e) => toggleLike(artwork.id, e)}
                    className={`absolute top-4 right-4 p-2 rounded-full transition-all ${
                      likedArtworks.includes(artwork.id)
                        ? "bg-red-500 text-white"
                        : "bg-card/80 backdrop-blur-sm text-foreground hover:bg-card"
                    }`}
                  >
                    <Heart size={18} fill={likedArtworks.includes(artwork.id) ? "currentColor" : "none"} />
                  </button>

                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-card/80 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                    {artwork.category}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {artwork.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {artwork.artist} · {artwork.year}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                    <Heart size={14} />
                    {artwork.likes + (likedArtworks.includes(artwork.id) ? 1 : 0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedArtwork && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedArtwork(null)}
        >
          <button
            onClick={() => setSelectedArtwork(null)}
            className="absolute top-6 right-6 p-2 text-card hover:text-card/80 transition-colors"
            aria-label="关闭"
          >
            <X size={32} />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              navigateArtwork("prev")
            }}
            className="absolute left-6 p-3 bg-card/10 hover:bg-card/20 rounded-full text-card transition-colors"
            aria-label="上一幅"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              navigateArtwork("next")
            }}
            className="absolute right-6 p-3 bg-card/10 hover:bg-card/20 rounded-full text-card transition-colors"
            aria-label="下一幅"
          >
            <ChevronRight size={24} />
          </button>

          {/* Artwork Display */}
          <div
            className="max-w-4xl max-h-[85vh] flex flex-col md:flex-row gap-8 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedArtwork.image || "/placeholder.svg"}
              alt={selectedArtwork.title}
              className="max-h-[60vh] md:max-h-[80vh] w-auto rounded-lg shadow-2xl"
            />
            <div className="text-card max-w-sm">
              <span className="text-sm opacity-70">{selectedArtwork.category}</span>
              <h2 className="font-serif text-3xl mt-2 mb-1">{selectedArtwork.title}</h2>
              <p className="opacity-80 mb-4">
                {selectedArtwork.artist} · {selectedArtwork.year}
              </p>
              <p className="text-sm opacity-70 leading-relaxed">{selectedArtwork.description}</p>
              <div className="flex items-center gap-2 mt-6">
                <button
                  onClick={(e) => toggleLike(selectedArtwork.id, e)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                    likedArtworks.includes(selectedArtwork.id) ? "bg-red-500 text-white" : "bg-card/10 hover:bg-card/20"
                  }`}
                >
                  <Heart size={16} fill={likedArtworks.includes(selectedArtwork.id) ? "currentColor" : "none"} />
                  {selectedArtwork.likes + (likedArtworks.includes(selectedArtwork.id) ? 1 : 0)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}

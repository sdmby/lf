"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Play, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const heroPoems = [
  { title: "静夜思", author: "李白", line: "举头望明月，低头思故乡" },
  { title: "登鹳雀楼", author: "王之涣", line: "欲穷千里目，更上一层楼" },
  { title: "春晓", author: "孟浩然", line: "春眠不觉晓，处处闻啼鸟" },
]

const features = [
  {
    icon: "📜",
    title: "传统技法",
    description: "严格遵循古法，传授正宗笔法与结构",
  },
  {
    icon: "🎨",
    title: "名师指导",
    description: "资深书法家一对一悉心指导，因材施教",
  },
  {
    icon: "🏛️",
    title: "文化浸润",
    description: "融入诗词文化，体悟书法背后的精神内涵",
  },
  {
    icon: "✨",
    title: "作品展示",
    description: "定期举办学员作品展览，记录成长历程",
  },
]

const testimonials = [
  {
    name: "张女士",
    role: "企业高管",
    content: "在墨韵学习书法三年，不仅技艺精进，更让我在繁忙工作中找到了内心的宁静。",
    avatar: "/chinese-woman-professional-portrait.jpg",
  },
  {
    name: "李先生",
    role: "大学教授",
    content: "老师教学严谨又不失趣味，让我这个零基础的学员也能逐步领略书法之美。",
    avatar: "/chinese-man-professor-portrait.jpg",
  },
  {
    name: "王同学",
    role: "高中生",
    content: "书法课不仅提升了我的审美，更培养了我的专注力和耐心，对学习帮助很大。",
    avatar: "/chinese-student-teenager-portrait.jpg",
  },
]

export default function HomePage() {
  const [currentPoem, setCurrentPoem] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [stats, setStats] = useState({ students: 0, years: 0, works: 0 })

  // Poem auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPoem((prev) => (prev + 1) % heroPoems.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Stats animation
  useEffect(() => {
    const animateStats = () => {
      const targets = { students: 3000, years: 15, works: 10000 }
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let step = 0
      const interval = setInterval(() => {
        step++
        const progress = step / steps
        const easeOut = 1 - Math.pow(1 - progress, 3)

        setStats({
          students: Math.round(targets.students * easeOut),
          years: Math.round(targets.years * easeOut),
          works: Math.round(targets.works * easeOut),
        })

        if (step >= steps) clearInterval(interval)
      }, stepDuration)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateStats()
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    const statsSection = document.getElementById("stats-section")
    if (statsSection) observer.observe(statsSection)

    return () => observer.disconnect()
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src="/elegant-chinese-calligraphy-brush-ink-wash-paintin.jpg" alt="书法背景" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Rotating Poem */}
          <div className="mb-8 h-20 flex items-center justify-center">
            <div key={currentPoem} className="page-transition">
              <p className="text-muted-foreground text-sm mb-2">
                《{heroPoems[currentPoem].title}》· {heroPoems[currentPoem].author}
              </p>
              <p className="font-serif text-2xl md:text-3xl text-accent">{heroPoems[currentPoem].line}</p>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 calligraphy-shadow">
            墨韵书法
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 tracking-[0.3em]">MOYU CALLIGRAPHY STUDIO</p>
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            以笔墨传承千年文化，让书法艺术走进现代生活
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/courses"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 flex items-center gap-2 shadow-lg"
            >
              探索课程
              <ArrowRight size={18} />
            </Link>
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className="px-8 py-4 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-2"
            >
              <Play size={18} />
              观看视频
            </button>
          </div>

          {/* Poem Indicators */}
          <div className="flex justify-center gap-2 mt-12">
            {heroPoems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPoem(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentPoem ? "bg-primary w-8" : "bg-border"
                }`}
                aria-label={`切换到诗句 ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">为何选择我们</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">十五年匠心传承，专注书法艺术教育</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-24 px-6 bg-muted">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <p className="font-serif text-5xl md:text-6xl text-primary mb-2">{stats.students}+</p>
              <p className="text-muted-foreground">累计学员</p>
            </div>
            <div className="p-8">
              <p className="font-serif text-5xl md:text-6xl text-primary mb-2">{stats.years}</p>
              <p className="text-muted-foreground">年教学经验</p>
            </div>
            <div className="p-8">
              <p className="font-serif text-5xl md:text-6xl text-primary mb-2">{stats.works}+</p>
              <p className="text-muted-foreground">学员作品</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">学员心声</h2>
            <p className="text-muted-foreground">听听他们的书法学习故事</p>
          </div>

          <div className="relative">
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border">
              <Quote className="text-primary/20 w-16 h-16 mb-6" />

              <div key={currentTestimonial} className="page-transition">
                <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8">
                  {testimonials[currentTestimonial].content}
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].avatar || "/placeholder.svg"}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonials[currentTestimonial].name}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[currentTestimonial].role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="上一条评价"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="下一条评价"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">开启您的书法之旅</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            无论您是初学者还是有一定基础，我们都有适合您的课程
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-foreground text-primary rounded-full font-medium hover:bg-primary-foreground/90 transition-all hover:scale-105"
          >
            预约体验课
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div className="bg-card rounded-2xl p-4 max-w-4xl w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-foreground">工作室介绍</h3>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <Play className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">视频播放区域</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

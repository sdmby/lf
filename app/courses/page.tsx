"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Check, Clock, Users, Star, ArrowRight, Filter } from "lucide-react"

const categories = ["全部", "入门基础", "进阶提升", "专项研习", "少儿课程"]

const courses = [
  {
    id: 1,
    title: "书法入门 · 楷书基础",
    category: "入门基础",
    description: "从零开始，掌握正确的握笔姿势和基本笔画，建立扎实的书法基础",
    duration: "3个月",
    students: 1280,
    rating: 4.9,
    price: 2980,
    features: ["基本笔画训练", "间架结构学习", "颜真卿楷书临摹", "作品点评指导"],
    image: "/chinese-calligraphy-kai-shu-regular-script-brush-i.jpg",
    popular: true,
  },
  {
    id: 2,
    title: "行书精进 · 流畅书写",
    category: "进阶提升",
    description: "在楷书基础上学习行书，体验笔墨流动之美",
    duration: "4个月",
    students: 856,
    rating: 4.8,
    price: 3980,
    features: ["行书笔法技巧", "王羲之兰亭序", "连笔与气韵", "个人风格培养"],
    image: "/chinese-calligraphy-xing-shu-running-script-brush-.jpg",
    popular: false,
  },
  {
    id: 3,
    title: "草书艺术 · 自由挥洒",
    category: "专项研习",
    description: "探索草书的奔放与自由，感受书法艺术的极致表达",
    duration: "6个月",
    students: 423,
    rating: 4.9,
    price: 5980,
    features: ["草书发展历史", "怀素自叙帖", "狂草技法", "创作实践"],
    image: "/chinese-calligraphy-cao-shu-cursive-script-brush-i.jpg",
    popular: false,
  },
  {
    id: 4,
    title: "少儿书法 · 启蒙班",
    category: "少儿课程",
    description: "专为6-12岁儿童设计，培养书写兴趣和专注力",
    duration: "持续课程",
    students: 2100,
    rating: 5.0,
    price: 199,
    priceUnit: "/课时",
    features: ["趣味教学方式", "硬笔软笔结合", "书法故事分享", "作品展示激励"],
    image: "/children-chinese-calligraphy-class-learning-happy-.jpg",
    popular: true,
  },
  {
    id: 5,
    title: "隶书研习 · 古朴之韵",
    category: "专项研习",
    description: "学习隶书的独特魅力，感受汉代书法的雄浑气象",
    duration: "4个月",
    students: 312,
    rating: 4.7,
    price: 4280,
    features: ["隶书起源与发展", "曹全碑临摹", "蚕头燕尾技法", "碑帖比较研究"],
    image: "/chinese-calligraphy-li-shu-clerical-script-ancient.jpg",
    popular: false,
  },
  {
    id: 6,
    title: "篆书溯源 · 文字之美",
    category: "专项研习",
    description: "探索最古老的书法形式，领略文字起源的神秘之美",
    duration: "5个月",
    students: 198,
    rating: 4.8,
    price: 4980,
    features: ["篆书历史文化", "大篆小篆区别", "篆刻基础", "印章设计"],
    image: "/chinese-calligraphy-seal-script-zhuan-shu-ancient-.jpg",
    popular: false,
  },
]

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [showFilters, setShowFilters] = useState(false)

  const filteredCourses =
    selectedCategory === "全部" ? courses : courses.filter((course) => course.category === selectedCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-primary tracking-widest mb-4">COURSES</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">课程体系</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从入门到精通，我们为不同阶段的学员提供系统化的书法课程
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-6 mb-12">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 border border-border rounded-lg mb-4"
          >
            <Filter size={18} />
            筛选课程
          </button>

          {/* Category Filters */}
          <div className={`flex flex-wrap gap-3 ${showFilters ? "block" : "hidden md:flex"}`}>
            {categories.map((category) => (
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

      {/* Courses Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Course Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {course.popular && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                      热门
                    </span>
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                    {course.category}
                  </span>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{course.description}</p>

                  {/* Course Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {course.students}人
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-amber-500" />
                      {course.rating}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {course.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check size={14} className="text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <span className="text-2xl font-semibold text-primary">¥{course.price}</span>
                      <span className="text-muted-foreground text-sm">{course.priceUnit || ""}</span>
                    </div>
                    <Link
                      href="/contact"
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1"
                    >
                      了解详情
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">暂无该类别的课程</p>
            </div>
          )}
        </div>
      </section>

      {/* Course Benefits */}
      <section className="py-24 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">课程特色</h2>
            <p className="text-muted-foreground">我们的教学优势</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "👨‍🏫", title: "名师授课", desc: "资深书法家亲自指导" },
              { icon: "📚", title: "系统课程", desc: "循序渐进的教学体系" },
              { icon: "✍️", title: "实践为主", desc: "70%时间用于书写练习" },
              { icon: "🎯", title: "个性辅导", desc: "针对性点评与建议" },
            ].map((item, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

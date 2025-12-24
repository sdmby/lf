"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Award, BookOpen, Heart, Users, ChevronDown } from "lucide-react"

const timeline = [
  { year: "2009", title: "工作室成立", description: "在北京文化艺术中心创立墨韵书法工作室" },
  { year: "2012", title: "首次展览", description: "举办首届学员作品展，获得社会广泛好评" },
  { year: "2015", title: "课程体系完善", description: "建立完整的从入门到精通的书法教学体系" },
  { year: "2018", title: "线上教学", description: "开设线上课程，让更多人能够学习书法艺术" },
  { year: "2021", title: "文化传承奖", description: "荣获北京市非物质文化遗产传承贡献奖" },
  { year: "2024", title: "新馆开放", description: "全新升级的教学空间正式投入使用" },
]

const teachers = [
  {
    name: "王墨轩",
    title: "创始人 · 首席导师",
    specialty: "楷书、行书",
    bio: "中国书法家协会会员，从事书法教育30余年，桃李满天下",
    image: "/chinese-elderly-calligraphy-master-portrait-elegan.jpg",
  },
  {
    name: "陈雅韵",
    title: "高级导师",
    specialty: "隶书、篆书",
    bio: "书法艺术硕士，多次获得全国书法大赛金奖",
    image: "/chinese-woman-calligraphy-teacher-professional-por.jpg",
  },
  {
    name: "林逸风",
    title: "青年导师",
    specialty: "草书、现代书法",
    bio: "新锐书法艺术家，致力于传统与现代的融合探索",
    image: "/chinese-young-man-artist-calligrapher-portrait.jpg",
  },
]

const faqs = [
  {
    question: "没有任何基础可以学习书法吗？",
    answer:
      "完全可以！我们有专门针对零基础学员设计的入门课程，从握笔姿势、基本笔画开始教学，循序渐进，让您轻松入门书法艺术。",
  },
  {
    question: "学习书法需要准备什么工具？",
    answer:
      "入门阶段，您只需准备毛笔、墨汁、宣纸和毛毡即可。我们的体验课会提供全套工具，正式学习后老师会根据您的学习阶段推荐合适的文房用品。",
  },
  {
    question: "多久能看到学习效果？",
    answer:
      "一般来说，坚持每周2-3次练习，1个月左右就能掌握基本笔画，3个月可以书写简单作品。当然，书法是一门需要长期积累的艺术，持续学习会让您不断精进。",
  },
  {
    question: "成人和儿童的课程有什么区别？",
    answer:
      "儿童课程更注重培养兴趣和专注力，教学节奏较慢，会融入更多趣味元素。成人课程则更系统深入，根据学员目标（如陶冶情操、考级等）定制学习计划。",
  },
]

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary tracking-widest mb-4">ABOUT US</p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">关于墨韵</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              十五载春秋，我们始终坚守着对书法艺术的热爱与敬畏， 以传承千年文化为己任，用心浇灌每一位学员的书法之梦。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="/chinese-calligraphy-studio-interior-elegant-bright.jpg" alt="工作室环境" className="rounded-2xl shadow-2xl w-full" />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                <p className="font-serif text-4xl">15</p>
                <p className="text-sm opacity-80">年专注书法</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">匠心传承</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    我们相信，书法不仅是一门技艺，更是一种精神的修炼。每一笔每一画，都蕴含着千年的文化积淀。
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">因材施教</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    每位学员都是独特的个体，我们根据不同年龄、基础和目标，制定个性化的学习方案。
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">文化社群</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    在这里，您不仅学习书法，更能结识志同道合的朋友，共同探索传统文化的魅力。
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">专业认证</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    作为书法家协会认证的教学机构，我们的教学质量获得业界一致认可。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-6 bg-muted">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">发展历程</h2>
            <p className="text-muted-foreground">每一步都是对梦想的坚守</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow">
                    <span className="text-primary font-serif text-2xl">{item.year}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-2 mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">导师团队</h2>
            <p className="text-muted-foreground">名师引路，共赴书法之美</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachers.map((teacher) => (
              <div key={teacher.name} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={teacher.image || "/placeholder.svg"}
                    alt={teacher.name}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-card text-sm">{teacher.bio}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{teacher.name}</h3>
                <p className="text-primary text-sm mb-1">{teacher.title}</p>
                <p className="text-muted-foreground text-sm">专长：{teacher.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-muted">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">常见问题</h2>
            <p className="text-muted-foreground">解答您的疑惑</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium text-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

/* ========================================
   墨韵轩书法工作室 - 主脚本
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 初始化所有功能
  initNavigation()
  initBackToTop()
  initPoemCarousel()
  initStatsCounter()
  initTestimonialsSlider()
  initFAQ()
  initCourseFilter()
  initGalleryFilter()
  initLightbox()
  initContactForm()
  initLikeButtons()
})

/* ========================================
   1. 导航栏功能
   ======================================== */
function initNavigation() {
  const navbar = document.getElementById("navbar")
  const navToggle = document.getElementById("navToggle")
  const navMenu = document.getElementById("navMenu")

  // 滚动时添加阴影
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  // 移动端菜单切换
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // 点击链接后关闭菜单
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })
  }
}

/* ========================================
   2. 回到顶部按钮
   ======================================== */
function initBackToTop() {
  const backToTop = document.getElementById("backToTop")

  if (!backToTop) return

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("visible")
    } else {
      backToTop.classList.remove("visible")
    }
  })

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

/* ========================================
   3. 诗句轮播（首页）
   ======================================== */
function initPoemCarousel() {
  const carousel = document.getElementById("poemCarousel")
  if (!carousel) return

  const slides = carousel.querySelectorAll(".poem-slide")
  let currentIndex = 0

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index)
    })
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length
    showSlide(currentIndex)
  }

  // 每5秒切换一次
  setInterval(nextSlide, 5000)
}

/* ========================================
   4. 数据统计动画
   ======================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll(".stat-number")

  if (statNumbers.length === 0) return

  let animated = false

  function animateNumbers() {
    statNumbers.forEach((stat) => {
      const target = Number.parseInt(stat.dataset.target)
      const duration = 2000
      const step = target / (duration / 16)
      let current = 0

      const timer = setInterval(() => {
        current += step
        if (current >= target) {
          stat.textContent = target
          clearInterval(timer)
        } else {
          stat.textContent = Math.floor(current)
        }
      }, 16)
    })
  }

  // 使用 Intersection Observer 监测可见性
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true
          animateNumbers()
        }
      })
    },
    { threshold: 0.5 },
  )

  const statsSection = document.querySelector(".stats")
  if (statsSection) {
    observer.observe(statsSection)
  }
}

/* ========================================
   5. 学员评价轮播
   ======================================== */
function initTestimonialsSlider() {
  const slider = document.getElementById("testimonialsSlider")
  if (!slider) return

  const cards = slider.querySelectorAll(".testimonial-card")
  const dots = slider.querySelectorAll(".dot")
  const prevBtn = document.getElementById("prevTestimonial")
  const nextBtn = document.getElementById("nextTestimonial")
  let currentIndex = 0

  function showTestimonial(index) {
    cards.forEach((card, i) => {
      card.classList.toggle("active", i === index)
    })
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index)
    })
  }

  function nextTestimonial() {
    currentIndex = (currentIndex + 1) % cards.length
    showTestimonial(currentIndex)
  }

  function prevTestimonial() {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length
    showTestimonial(currentIndex)
  }

  if (prevBtn) prevBtn.addEventListener("click", prevTestimonial)
  if (nextBtn) nextBtn.addEventListener("click", nextTestimonial)

  // 点击圆点切换
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentIndex = i
      showTestimonial(currentIndex)
    })
  })

  // 自动播放
  setInterval(nextTestimonial, 6000)
}

/* ========================================
   6. FAQ 折叠面板
   ======================================== */
function initFAQ() {
  const faqList = document.getElementById("faqList")
  if (!faqList) return

  const faqItems = faqList.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")

    question.addEventListener("click", () => {
      // 关闭其他打开的项
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active")
        }
      })

      // 切换当前项
      item.classList.toggle("active")
    })
  })
}

/* ========================================
   7. 课程筛选
   ======================================== */
function initCourseFilter() {
  const filterBar = document.getElementById("filterBar")
  const coursesList = document.getElementById("coursesList")

  if (!filterBar || !coursesList) return

  const filterBtns = filterBar.querySelectorAll(".filter-btn")
  const courseCards = coursesList.querySelectorAll(".course-detail-card")

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter

      // 更新按钮状态
      filterBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      // 筛选课程
      courseCards.forEach((card) => {
        const category = card.dataset.category
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden")
        } else {
          card.classList.add("hidden")
        }
      })
    })
  })

  // 课程详情按钮
  const infoButtons = document.querySelectorAll(".course-info-btn")
  const modal = document.getElementById("courseModal")
  const modalClose = document.getElementById("modalClose")
  const modalBody = document.getElementById("modalBody")

  const courseDetails = {
    "kaishu-basic": {
      title: "楷书基础班",
      content: `
        <h2>课程简介</h2>
        <p>楷书是学习书法的基础，本课程从执笔姿势、基本笔画开始，系统学习楷书结构规律。以欧阳询《九成宫醴泉铭》为主要范本，结合颜真卿、柳公权等名家作品进行教学。</p>
        <h3>课程大纲</h3>
        <ul>
          <li>第1-2课：执笔姿势与基本运笔</li>
          <li>第3-6课：横、竖、撇、捺等基本笔画</li>
          <li>第7-10课：点、折、钩等笔画与组合</li>
          <li>第11-14课：独体字结构规律</li>
          <li>第15-16课：合体字结构与作品创作</li>
        </ul>
        <h3>适合人群</h3>
        <p>零基础学员，希望系统学习书法的成人和青少年</p>
      `,
    },
    "xingshu-intermediate": {
      title: "行书进阶班",
      content: `
        <h2>课程简介</h2>
        <p>行书介于楷书与草书之间，兼具实用性与艺术性。本课程以王羲之《兰亭序》为主要范本，学习行书的连贯与气韵，体会行云流水之美。</p>
        <h3>课程大纲</h3>
        <ul>
          <li>第1-4课：行书基本笔法与连笔技巧</li>
          <li>第5-8课：《兰亭序》临摹（上）</li>
          <li>第9-12课：《兰亭序》临摹（下）</li>
          <li>第13-16课：其他名家行书鉴赏与临摹</li>
          <li>第17-20课：行书创作实践</li>
        </ul>
        <h3>适合人群</h3>
        <p>有楷书基础，希望提升书写速度和艺术表现力的学员</p>
      `,
    },
    "caoshu-advanced": {
      title: "草书研习班",
      content: `
        <h2>课程简介</h2>
        <p>草书是书法艺术的最高境界，本课程探索草书艺术的自由与奔放，学习张旭、怀素的狂草神韵，培养书法创作的个性表达与艺术境界。</p>
        <h3>课程大纲</h3>
        <ul>
          <li>第1-4课：草书源流与基本符号</li>
          <li>第5-10课：章草与今草技法</li>
          <li>第11-16课：狂草欣赏与临摹</li>
          <li>第17-20课：草书创作与个人风格培养</li>
          <li>第21-24课：作品点评与展览准备</li>
        </ul>
        <h3>适合人群</h3>
        <p>有行书基础，追求书法艺术更高境界的学员</p>
      `,
    },
  }

  if (modal && modalClose && modalBody) {
    infoButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const courseId = btn.dataset.course
        const course = courseDetails[courseId]

        if (course) {
          modalBody.innerHTML = course.content
          modal.classList.add("active")
          document.body.style.overflow = "hidden"
        }
      })
    })

    modalClose.addEventListener("click", closeModal)
    modal.querySelector(".modal-overlay").addEventListener("click", closeModal)

    function closeModal() {
      modal.classList.remove("active")
      document.body.style.overflow = ""
    }
  }
}

/* ========================================
   8. 作品筛选
   ======================================== */
function initGalleryFilter() {
  const filterBar = document.getElementById("galleryFilter")
  const galleryGrid = document.getElementById("galleryGrid")

  if (!filterBar || !galleryGrid) return

  const filterBtns = filterBar.querySelectorAll(".filter-btn")
  const galleryItems = galleryGrid.querySelectorAll(".gallery-item")

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter

      filterBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      galleryItems.forEach((item) => {
        const category = item.dataset.category
        if (filter === "all" || category === filter) {
          item.classList.remove("hidden")
        } else {
          item.classList.add("hidden")
        }
      })
    })
  })
}

/* ========================================
   9. 灯箱功能
   ======================================== */
function initLightbox() {
  const lightbox = document.getElementById("lightbox")
  const lightboxImage = document.getElementById("lightboxImage")
  const lightboxInfo = document.getElementById("lightboxInfo")
  const lightboxClose = document.getElementById("lightboxClose")
  const lightboxPrev = document.getElementById("lightboxPrev")
  const lightboxNext = document.getElementById("lightboxNext")

  if (!lightbox) return

  const galleryItems = document.querySelectorAll(".gallery-item")
  let currentIndex = 0

  const images = Array.from(galleryItems).map((item) => ({
    src: item.querySelector("img").src,
    title: item.querySelector(".gallery-info h3")?.textContent || "",
    desc: item.querySelector(".gallery-info p")?.textContent || "",
  }))

  function showImage(index) {
    const image = images[index]
    lightboxImage.src = image.src
    lightboxInfo.innerHTML = `<h3>${image.title}</h3><p>${image.desc}</p>`
    currentIndex = index
  }

  function openLightbox(index) {
    showImage(index)
    lightbox.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  function closeLightbox() {
    lightbox.classList.remove("active")
    document.body.style.overflow = ""
  }

  // 点击放大按钮打开灯箱
  document.querySelectorAll(".gallery-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number.parseInt(btn.dataset.index)
      openLightbox(index)
    })
  })

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox)

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length
      showImage(currentIndex)
    })
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % images.length
      showImage(currentIndex)
    })
  }

  // 键盘控制
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return

    if (e.key === "Escape") closeLightbox()
    if (e.key === "ArrowLeft") lightboxPrev?.click()
    if (e.key === "ArrowRight") lightboxNext?.click()
  })
}

/* ========================================
   10. 点赞功能
   ======================================== */
function initLikeButtons() {
  const likeButtons = document.querySelectorAll(".gallery-like")

  // 从 localStorage 获取已点赞的作品
  const likedItems = JSON.parse(localStorage.getItem("likedItems") || "[]")

  likeButtons.forEach((btn) => {
    const id = btn.dataset.id
    const countEl = btn.querySelector(".like-count")

    // 恢复点赞状态
    if (likedItems.includes(id)) {
      btn.classList.add("liked")
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation()

      const isLiked = btn.classList.toggle("liked")
      let count = Number.parseInt(countEl.textContent)

      if (isLiked) {
        count++
        if (!likedItems.includes(id)) {
          likedItems.push(id)
        }
      } else {
        count--
        const index = likedItems.indexOf(id)
        if (index > -1) {
          likedItems.splice(index, 1)
        }
      }

      countEl.textContent = count
      localStorage.setItem("likedItems", JSON.stringify(likedItems))
    })
  })
}

/* ========================================
   11. 联系表单验证
   ======================================== */
function initContactForm() {
  const form = document.getElementById("contactForm")
  const successMessage = document.getElementById("successMessage")
  const resetFormBtn = document.getElementById("resetForm")
  const submitBtn = document.getElementById("submitBtn")

  if (!form) return

  // 设置日期最小值为今天
  const dateInput = document.getElementById("date")
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0]
    dateInput.min = today
  }

  // 验证规则
  const validators = {
    name: (value) => {
      if (!value.trim()) return "请输入姓名"
      if (value.trim().length < 2) return "姓名至少2个字符"
      return ""
    },
    phone: (value) => {
      if (!value.trim()) return "请输入手机号"
      if (!/^1[3-9]\d{9}$/.test(value)) return "请输入正确的手机号"
      return ""
    },
    email: (value) => {
      if (value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "请输入正确的邮箱格式"
      }
      return ""
    },
    course: (value) => {
      if (!value) return "请选择意向课程"
      return ""
    },
    date: (value) => {
      if (!value) return "请选择预约日期"
      return ""
    },
    time: (value) => {
      if (!value) return "请选择预约时间"
      return ""
    },
  }

  // 实时验证
  Object.keys(validators).forEach((field) => {
    const input = document.getElementById(field)
    const errorEl = document.getElementById(field + "Error")

    if (input && errorEl) {
      input.addEventListener("blur", () => {
        const error = validators[field](input.value)
        errorEl.textContent = error
        input.classList.toggle("error", !!error)
      })

      input.addEventListener("input", () => {
        if (input.classList.contains("error")) {
          const error = validators[field](input.value)
          errorEl.textContent = error
          input.classList.toggle("error", !!error)
        }
      })
    }
  })

  // 表单提交
  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // 验证所有字段
    let isValid = true

    Object.keys(validators).forEach((field) => {
      const input = document.getElementById(field)
      const errorEl = document.getElementById(field + "Error")

      if (input && errorEl) {
        const error = validators[field](input.value)
        errorEl.textContent = error
        input.classList.toggle("error", !!error)
        if (error) isValid = false
      }
    })

    // 验证协议勾选
    const agreement = document.getElementById("agreement")
    const agreementError = document.getElementById("agreementError")
    if (!agreement.checked) {
      agreementError.textContent = "请阅读并同意相关协议"
      isValid = false
    } else {
      agreementError.textContent = ""
    }

    if (!isValid) return

    // 模拟提交
    submitBtn.classList.add("loading")
    submitBtn.disabled = true

    setTimeout(() => {
      submitBtn.classList.remove("loading")
      submitBtn.disabled = false
      form.style.display = "none"
      successMessage.classList.add("show")
    }, 1500)
  })

  // 重置表单
  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      form.reset()
      form.style.display = "block"
      successMessage.classList.remove("show")

      // 清除所有错误状态
      form.querySelectorAll(".error").forEach((el) => el.classList.remove("error"))
      form.querySelectorAll(".error-message").forEach((el) => (el.textContent = ""))
    })
  }
}

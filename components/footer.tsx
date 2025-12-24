import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <span className="text-primary-foreground font-serif text-2xl">墨</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold">墨韵书法</h3>
                <p className="text-xs opacity-70 tracking-widest">MOYU CALLIGRAPHY</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              传承千年书法艺术，以笔墨传递文化之美。在这里，每一笔都是对传统的致敬，每一画都是心灵的表达。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">快速导航</h4>
            <ul className="space-y-2">
              {["关于我们", "课程体系", "作品展廊", "联系预约"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item === "关于我们" ? "about" : item === "课程体系" ? "courses" : item === "作品展廊" ? "gallery" : "contact"}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">联系方式</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm opacity-80">
                <MapPin size={16} className="shrink-0" />
                <span>北京市朝阳区文化艺术中心3层</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Phone size={16} className="shrink-0" />
                <span>400-888-9999</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Mail size={16} className="shrink-0" />
                <span>hello@moyucalligraphy.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Clock size={16} className="shrink-0" />
                <span>周二至周日 9:00-21:00</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">订阅资讯</h4>
            <p className="text-sm opacity-80 mb-4">获取最新课程信息与书法知识</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="您的邮箱地址"
                className="w-full px-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 text-sm"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 rounded-lg bg-primary-foreground text-primary font-medium text-sm hover:bg-primary-foreground/90 transition-colors"
              >
                订阅
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-60">© 2025 墨韵书法工作室 版权所有</p>
          <div className="flex items-center gap-6 text-sm opacity-60">
            <span>京ICP备XXXXXXXX号</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

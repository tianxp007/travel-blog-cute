import { Heart, Github, Coffee, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t-4 border-travel-pinkLight mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* 左侧：版权信息 */}
          <div className="text-center md:text-left">
            <p className="text-travel-pinkDark font-semibold">
              © 2026 TravelShare ✈️
              <span className="mx-2">❤️</span>
              一起看世界
            </p>
          </div>

          {/* 中间：Slogan */}
          <div className="flex items-center gap-2 text-travel-purple font-medium">
            <span>🌍 身体和灵魂，</span>
            <span>总有一个在路上 🚶</span>
          </div>

          {/* 右侧：技术栈 */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-travel-pinkDark hover:text-travel-pink transition-colors text-sm font-semibold"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-travel-pinkLight">|</span>
            <span className="flex items-center gap-1 text-travel-orange font-medium text-sm">
              <Coffee className="w-4 h-4" />
              <span>请我喝咖啡</span>
            </span>
          </div>
        </div>

        {/* 底部：技术标签 */}
        <div className="mt-6 pt-6 border-t-2 border-travel-pinkLight/30 text-center">
          <p className="text-gray-500 text-sm">
            <span className="mx-1">Built with</span>
            <span className="text-travel-blueDark font-bold mx-1">React</span>
            <span className="mx-1">+</span>
            <span className="text-travel-pinkDark font-bold mx-1">TypeScript</span>
            <span className="mx-1">+</span>
            <span className="text-green-600 font-bold mx-1">Tailwind</span>
            <span className="mx-2">✨</span>
            <span className="text-travel-orange font-bold">旅行主题</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

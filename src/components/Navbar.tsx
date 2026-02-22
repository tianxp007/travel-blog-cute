import { useState, useEffect } from 'react'
import { Home, User, Menu, X, Github, Mail } from 'lucide-react'

type Page = 'home' | 'post' | 'about'

interface NavbarProps {
  onNavigate: (page: Page, postId?: string) => void
  currentPage: Page
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home' as Page, label: '🏠 首页' },
    { id: 'about' as Page, label: '📍 关于' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-soft py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 group"
        >
          <span className="text-3xl">✈️</span>
          <span className="font-bold text-xl text-travel-pinkDark">
            TravelShare
          </span>
        </button>

        {/* 桌面导航 */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-5 py-2.5 rounded-full font-bold transition-all duration-200 ${
                currentPage === item.id
                  ? 'bg-travel-pink text-white shadow-cute'
                  : 'text-travel-pinkDark hover:bg-travel-pinkLight'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          {/* 社交链接 */}
          <div className="ml-4 flex items-center gap-2 border-l-2 border-travel-pinkLight pl-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-travel-pinkDark hover:bg-travel-pinkLight transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="p-2 rounded-full text-travel-pinkDark hover:bg-travel-pinkLight transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-travel-pinkDark hover:bg-travel-pinkLight"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 移动端菜单 */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-soft border-t-2 border-travel-pinkLight">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full px-4 py-3 rounded-full font-bold transition-all ${
                  currentPage === item.id
                    ? 'bg-travel-pink text-white'
                    : 'text-travel-pinkDark hover:bg-travel-pinkLight'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

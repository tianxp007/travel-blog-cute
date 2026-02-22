import { useState, useEffect } from 'react'
import { Sparkles, MapPin, Camera, Compass } from 'lucide-react'

const slogans = [
  "世界很大，我想去看看 🌍",
  "旅行是最美的教养 🌟",
  "用脚步丈量世界 ✈️",
  "每一次出发都是成长 🚀",
  "在路上，遇见更好的自己 🌈",
  "旅行是对生活的热爱 💖",
]

export default function ProfileCard() {
  const [currentSlogan, setCurrentSlogan] = useState("")
  const [sloganIndex, setSloganIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    if (sloganIndex >= slogans.length) {
      setSloganIndex(0)
    }
    
    const currentText = slogans[sloganIndex]
    
    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setCurrentSlogan(prev => currentText.slice(0, charIndex + 1))
        setCharIndex(prev => prev + 1)
      }, 80)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setSloganIndex(prev => (prev + 1) % slogans.length)
        setCharIndex(0)
        setCurrentSlogan("")
      }, 3000)
      return () => clearTimeout(timeout)
    }
  }, [charIndex, sloganIndex])

  return (
    <div className="relative group">
      {/* 彩虹背景 */}
      <div className="absolute -inset-2 bg-gradient-to-r from-travel-pink via-travel-blue to-travel-green rounded-[40px] blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
      
      <div className="relative bg-white/95 backdrop-blur-sm rounded-[30px] p-8 md:p-10 shadow-cute">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* 头像 */}
          <div className="relative">
            <div className="w-36 h-36 md:w-44 md:h-44 overflow-hidden border-6 border-travel-pinkLight shadow-cute">
              <img
                src="/avatar.jpg"
                alt="Avatar"
                className="object-cover"
                style={{
                  width: '144px',
                  height: '144px',
                  borderRadius: '50px',
                  transform: 'rotate(-30deg)',
                }}
              />
            </div>
            {/* 装饰 */}
            <span className="absolute -top-2 -right-2 text-3xl animate-float">🎈</span>
            <span className="absolute -bottom-1 -right-1 text-2xl animate-float-delayed">📸</span>
            <span className="absolute -top-1 -left-3 text-xl animate-float-slow">✈️</span>
            {/* 添加闪烁星星 */}
            <span className="absolute top-0 left-0 text-2xl animate-twinkle">⭐</span>
            <span className="absolute bottom-0 right-0 text-xl animate-twinkle-delayed">✨</span>
          </div>

          {/* 个人信息 */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="text-travel-pinkDark">Travel</span>
              <span className="text-travel-blueDark">Share</span>
              <span className="text-2xl ml-2">🌍</span>
            </h1>
            
            {/* 打字机效果标语 */}
            <div className="h-8 flex items-center justify-center md:justify-start mb-4">
              <Sparkles className="w-5 h-5 text-travel-yellowDark mr-2 flex-shrink-0" />
              <span className="text-travel-purple font-bold text-lg">
                {currentSlogan}
                <span className="animate-pulse">|</span>
              </span>
            </div>

            {/* 标签 */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
              <span className="tag-travel">🌸 旅行博主</span>
              <span className="tag-travel-blue">📸 摄影爱好者</span>
              <span className="tag-travel-green">🗺️ 地图控</span>
              <span className="tag-travel-yellow">🍜 美食探索者</span>
            </div>

            {/* 简介 */}
            <p className="text-gray-600 max-w-lg leading-relaxed">
              嗨！我是你们的旅行小助手 👋
              喜欢探索世界的每一个角落，分享旅途中的美好与感动。
              让我们一起踏上旅程，发现未知的美好吧！🌟
            </p>
          </div>
        </div>
      </div>

      {/* 装饰元素 */}
      <span className="absolute -left-4 top-1/2 text-4xl opacity-50 animate-float-slow">🧭</span>
      <span className="absolute -right-4 top-1/3 text-4xl opacity-50 animate-float-delayed">🌍</span>
    </div>
  )
}

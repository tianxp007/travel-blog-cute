import { useEffect, useState } from 'react'
import { MapPin, Camera, Compass, Heart, Mail, Github, Globe, Suitcase } from 'lucide-react'

interface TimelineItem {
  year: string
  title: string
  description: string
  emoji: string
  countries: string[]
}

export default function AboutPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 10,
        y: (e.clientY / window.innerHeight) * 10
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const timeline: TimelineItem[] = [
    {
      year: "2018",
      title: "开始旅行",
      description: "第一次踏上出国的旅程，从此爱上旅行",
      emoji: "🎒",
      countries: ["日本", "韩国"]
    },
    {
      year: "2020",
      title: "深度探索",
      description: "开始做旅行攻略，分享旅行故事",
      emoji: "📝",
      countries: ["法国", "意大利", "瑞士"]
    },
    {
      year: "2022",
      title: "环游世界",
      description: "立下环游世界的目标，开始系统性旅行",
      emoji: "🌍",
      countries: ["新西兰", "澳大利亚", "泰国"]
    },
    {
      year: "2024",
      title: "创建博客",
      description: "决定把旅行经历分享给更多人",
      emoji: "✨",
      countries: ["巴厘岛", "新加坡", "台湾"]
    }
  ]

  const travelStats = [
    { label: "去过国家", value: "15+", emoji: "🌍", color: "bg-travel-blueLight" },
    { label: "旅行天数", value: "200+", emoji: "✈️", color: "bg-travel-pinkLight" },
    { label: "拍摄照片", value: "10000+", emoji: "📸", color: "bg-travel-greenLight" },
    { label: "美食探索", value: "500+", emoji: "🍜", color: "bg-travel-yellow" }
  ]

  const favoritePlaces = [
    { name: "京都", country: "日本", emoji: "🌸", desc: "千年古都的静谧" },
    { name: "皇后镇", country: "新西兰", emoji: "🏔️", desc: "冒险者的天堂" },
    { name: "巴黎", country: "法国", emoji: "🗼", desc: "浪漫之都" },
    { name: "巴厘岛", country: "印尼", emoji: "🏝️", desc: "度假胜地" }
  ]

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 标题区 */}
        <header className="text-center mb-12">
          <div className="relative inline-block mb-6">
            {/* 头像 */}
            <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-8 border-travel-pinkLight shadow-cute relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
              {/* 光晕 */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-travel-pink/20 to-travel-blue/20 rounded-full blur-xl -z-10"
                style={{ 
                  transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              />
            </div>
            {/* 装饰 */}
            <span className="absolute -top-2 -right-2 text-4xl animate-float">✈️</span>
            <span className="absolute -bottom-1 -left-2 text-3xl animate-float-delayed">🎈</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-travel-pinkDark">关于</span>
            <span className="text-travel-blueDark"> 我</span>
            <span className="text-2xl ml-2">🌍</span>
          </h1>
          <p className="text-travel-purple text-lg max-w-2xl mx-auto">
            一个热爱旅行、热爱生活的普通人 💖
          </p>
        </header>

        {/* 旅行统计 */}
        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {travelStats.map((stat, index) => (
              <div
                key={index}
                className={`${stat.color} rounded-cute p-5 text-center shadow-soft hover:scale-105 transition-transform`}
              >
                <span className="text-3xl block mb-2">{stat.emoji}</span>
                <span className="text-2xl font-bold text-travel-pinkDark block">{stat.value}</span>
                <span className="text-sm text-travel-purple">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 时间线 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-travel-pinkDark">
            <span className="text-3xl">📅</span> 我的旅行历程
          </h2>
          
          <div className="relative">
            {/* 垂直线 */}
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-travel-pink via-travel-blue to-travel-green rounded-full" />
            
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-12">
                  {/* 圆点 */}
                  <div className="absolute left-1 top-2 w-7 h-7 rounded-full bg-white border-4 border-travel-pink flex items-center justify-center text-lg shadow-soft">
                    {item.emoji}
                  </div>
                  
                  <div className="bg-white rounded-cute p-5 shadow-soft">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-travel-pink text-white px-3 py-1 rounded-full font-bold text-sm">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-travel-pinkDark mb-1">{item.title}</h3>
                    <p className="text-travel-purple text-sm mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.countries.map((country, i) => (
                        <span key={i} className="text-xs bg-travel-blueLight text-travel-blueDark px-2 py-1 rounded-full">
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 最爱目的地 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-travel-blueDark">
            <span className="text-3xl">❤️</span> 最爱目的地
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favoritePlaces.map((place, index) => (
              <div
                key={index}
                className="bg-white rounded-cute p-5 shadow-soft flex items-center gap-4 hover:scale-105 transition-transform"
              >
                <span className="text-4xl">{place.emoji}</span>
                <div>
                  <h3 className="font-bold text-travel-pinkDark">{place.name}</h3>
                  <p className="text-xs text-travel-purple">{place.country}</p>
                  <p className="text-sm text-gray-500">{place.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 旅行装备 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-travel-green-600">
            <span className="text-3xl">🎒</span> 旅行装备
          </h2>
          
          <div className="bg-travel-greenLight/30 rounded-cute p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { icon: "📷", name: "相机", desc: "索尼A7C" },
                { icon: "🎒", name: "背包", desc: "Osprey" },
                { icon: "✈️", name: "行李箱", desc: "新秀丽" },
                { icon: "🧳", name: "收纳", desc: "压缩袋" }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-soft">
                  <span className="text-3xl block mb-2">{item.icon}</span>
                  <span className="font-bold text-travel-pinkDark block">{item.name}</span>
                  <span className="text-xs text-travel-purple">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 联系方式 */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-travel-purple">
            <span className="text-3xl">📮</span> 联系我
          </h2>
          
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              { icon: <Github className="w-6 h-6" />, label: "GitHub", url: "#" },
              { icon: <Mail className="w-6 h-6" />, label: "Email", url: "mailto:hello@example.com" },
              { icon: <Globe className="w-6 h-6" />, label: "Website", url: "#" }
            ].map((item, index) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-travel-pinkLight text-travel-pinkDark rounded-full font-bold hover:bg-travel-pink hover:text-white transition-all"
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* 底部留白 */}
      <div className="h-16" />
    </div>
  )
}

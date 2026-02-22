import { Sparkles, MapPin } from 'lucide-react'
import ProfileCard from '../components/ProfileCard'
import PostCard from '../components/PostCard'
import { posts, Post } from '../data/posts'

type Page = 'home' | 'post' | 'about'

interface HomePageProps {
  onNavigate: (page: Page, postId?: string) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  // 热门照片
  const photos = [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=300&fit=crop",
  ]

  return (
    <div className="min-h-screen">
      {/* 英雄区 */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <ProfileCard />
        </div>
      </section>

      {/* 照片墙 */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">📸</span>
            <h2 className="text-2xl md:text-3xl font-bold text-travel-pinkDark">
              旅行相册
            </h2>
            <span className="text-2xl animate-pulse-soft">✨</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((photo, index) => (
              <div
                key={index}
                className={`relative rounded-cute overflow-hidden shadow-soft group ${
                  index % 3 === 0 ? 'md:row-span-2' : ''
                }`}
              >
                <img
                  src={photo}
                  alt={`旅行照片 ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 文章列表区 */}
      <section className="py-8 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">📖</span>
            <h2 className="text-2xl md:text-3xl font-bold text-travel-pinkDark">
              旅行日记
            </h2>
            <span className="text-2xl animate-pulse-soft">✈️</span>
          </div>

          {/* 文章网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post: Post, index: number) => (
              <div
                key={post.id}
                className="animate-float"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <PostCard
                  post={post}
                  onClick={() => onNavigate('post', post.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 目的地标签云 */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🗺️</span>
            <h3 className="text-xl font-bold text-travel-purple">热门目的地</h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {['日本', '法国', '巴厘岛', '新西兰', '新加坡', '台湾', '泰国', '韩国', '意大利', '瑞士'].map((tag, index) => (
              <button
                key={tag}
                className={`px-5 py-2.5 rounded-full font-bold transition-all duration-200 hover:scale-110 ${
                  index % 4 === 0 ? 'tag-travel' :
                  index % 4 === 1 ? 'tag-travel-blue' :
                  index % 4 === 2 ? 'tag-travel-green' :
                  'tag-travel-yellow'
                }`}
              >
                <MapPin className="w-3 h-3 inline mr-1" />
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 底部装饰 */}
      <div className="h-16 flex items-center justify-center gap-4">
        <span className="text-2xl animate-float">🧳</span>
        <span className="text-travel-purple font-bold">下一站，会去哪里呢？</span>
        <span className="text-2xl animate-float-delayed">🌍</span>
      </div>
    </div>
  )
}

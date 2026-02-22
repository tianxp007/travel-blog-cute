import { useEffect, useState } from 'react'
import { ArrowLeft, Calendar, Clock, Heart, Share2, MapPin, Camera, Lightbulb } from 'lucide-react'
import { getPostById, Post } from '../data/posts'

interface PostPageProps {
  postId: string
}

export default function PostPage({ postId }: PostPageProps) {
  const [post, setPost] = useState<Post | null>(null)
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)

  useEffect(() => {
    const foundPost = getPostById(postId)
    if (foundPost) {
      setPost(foundPost)
      setLikeCount(foundPost.likes)
    }
  }, [postId])

  const handleLike = () => {
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl block mb-4">🧭</span>
          <h2 className="text-2xl font-bold text-travel-pinkDark mb-2">文章走丢了</h2>
          <p className="text-travel-purple">可能是去探索新地方了...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-8">
      {/* 封面大图 */}
      <div className="relative h-72 md:h-96">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* 返回按钮 */}
        <button 
          onClick={() => window.history.back()}
          className="absolute top-20 left-4 md:left-8 flex items-center gap-2 text-white/90 hover:text-white transition-colors"
        >
          <span className="text-2xl">⬅️</span>
          <span className="font-bold">返回</span>
        </button>

        {/* 标题 */}
        <div className="absolute bottom-8 left-4 md:left-8 right-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map((tag, index) => (
              <span
                key={tag}
                className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {post.location}, {post.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 简介 */}
        <div className="bg-white rounded-cute p-6 shadow-soft mb-8">
          <p className="text-gray-600 text-lg leading-relaxed">
            {post.description}
          </p>
        </div>

        {/* 行程安排 */}
        {post.itinerary && post.itinerary.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-travel-pinkDark flex items-center gap-2">
              <span>📅</span> 行程安排
            </h2>
            <div className="space-y-4">
              {post.itinerary.map((item, index) => (
                <div key={index} className="bg-white rounded-cute p-5 shadow-soft">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-travel-pink text-white px-3 py-1 rounded-full font-bold text-sm">
                      {item.day}
                    </span>
                    <h3 className="font-bold text-travel-pinkDark">{item.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.activities.map((activity, i) => (
                      <span key={i} className="bg-travel-blueLight text-travel-blueDark px-3 py-1 rounded-full text-sm">
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 实用Tips */}
        {post.tips && post.tips.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-travel-green-600 flex items-center gap-2">
              <Lightbulb className="w-6 h-6" /> 小贴士
            </h2>
            <div className="bg-travel-yellow/30 rounded-cute p-6">
              <ul className="space-y-2">
                {post.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-travel-yellowDark mt-1">💡</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 底部操作栏 */}
        <div className="flex items-center justify-center gap-4 pt-8 border-t border-travel-pinkLight">
          {/* 点赞按钮 */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              liked
                ? 'bg-travel-pink text-white'
                : 'bg-travel-pinkLight text-travel-pinkDark hover:bg-travel-pink'
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span>{likeCount}</span>
          </button>

          {/* 分享按钮 */}
          <button className="flex items-center gap-2 px-6 py-3 bg-travel-blueLight text-travel-blueDark rounded-full font-bold hover:bg-travel-blue hover:text-white transition-all">
            <Share2 className="w-5 h-5" />
            <span>分享</span>
          </button>
        </div>

        {/* 相关文章推荐 */}
        <section className="mt-12 pt-8 border-t-4 border-travel-pinkLight">
          <h3 className="text-xl font-bold mb-6 text-travel-pinkDark flex items-center gap-2">
            <span>📚</span> 相关文章推荐
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="p-4 bg-travel-greenLight/50 hover:bg-travel-greenLight rounded-xl cursor-pointer transition-all hover:scale-105"
              >
                <span className="text-3xl mb-2 block">✈️</span>
                <h4 className="font-bold text-travel-purple">
                  更多精彩旅行日记正在准备中...
                </h4>
                <p className="text-sm text-travel-purple/70 mt-1">敬请期待 ✨</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 底部留白 */}
      <div className="h-16" />
    </div>
  )
}

import { Calendar, ArrowRight, Heart, MapPin, Eye } from 'lucide-react'

interface Post {
  id: string
  title: string
  description: string
  coverImage: string
  location: string
  date: string
  tags: string[]
  readTime: string
  likes: number
  views: number
}

interface PostCardProps {
  post: Post
  onClick: () => void
}

const tagColors = [
  'tag-travel',
  'tag-travel-blue', 
  'tag-travel-green',
  'tag-travel-yellow',
]

export default function PostCard({ post, onClick }: PostCardProps) {
  return (
    <article
      onClick={onClick}
      className="group cursor-pointer card-cute relative overflow-hidden"
    >
      {/* 封面图 */}
      <div className="relative h-48 -mx-5 -mt-5 mb-4 overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* 地点标记 */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full text-xs font-semibold text-travel-pinkDark">
          <MapPin className="w-3 h-3" />
          {post.location}
        </div>
      </div>

      <div className="relative">
        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.slice(0, 2).map((tag, index) => (
            <span
              key={tag}
              className={`${tagColors[index % tagColors.length]}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 标题 */}
        <h3 className="text-lg font-bold mb-2 text-travel-pinkDark group-hover:text-travel-pink transition-colors line-clamp-2">
          {post.title}
          <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity inline-block transform group-hover:translate-x-1">
            📖
          </span>
        </h3>

        {/* 描述 */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {post.description}
        </p>

        {/* 元信息 */}
        <div className="flex items-center justify-between text-xs text-travel-purple">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {post.date}
            </span>
            <span className="bg-travel-yellow px-2 py-0.5 rounded-full">
              {post.readTime}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {post.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3 text-travel-pink" />
              {post.likes}
            </span>
          </div>
        </div>

        {/* 悬浮时显示的箭头 */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2">
          <span className="text-2xl">👉</span>
        </div>
      </div>
    </article>
  )
}

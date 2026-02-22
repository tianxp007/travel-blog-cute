export interface Post {
  id: string
  title: string
  description: string
  coverImage: string
  location: string
  country: string
  content: string
  date: string
  tags: string[]
  readTime: string
  likes: number
  views: number
  itinerary: {
    day: string
    title: string
    activities: string[]
  }[]
  tips: string[]
}

export const posts: Post[] = [
  {
    id: "01-kyoto-spring",
    title: "京都赏樱攻略 | 遇见粉色的春天 🌸",
    description: "漫步在岚山的竹林中，感受千年古都的浪漫春色...",
    coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop",
    location: "京都",
    country: "日本",
    date: "2026-04-15",
    tags: ["日本", "赏樱", "古镇"],
    readTime: "8 min",
    likes: 328,
    views: 1520,
    content: `
# 京都赏樱攻略 🌸

> 春天一定要去一次京都，看一场樱花雨

## 为什么选择京都？

京都被誉为"千年古都"，拥有保存完好的古建筑和寺庙。每到春天，樱花盛开，整个城市仿佛变成了粉色的童话世界。

## 最佳赏樱地点

### 1. 岚山 🚃
- 竹林小径与樱花交织
- 乘坐嵯峨野观光小火车
- 建议游玩时间：半天

### 2. 清水寺 🏯
- 俯瞰整个京都城
- 夜樱灯光秀不可错过
- 人较多，建议早去

### 3. 哲学之道 🚶
- 2公里长的樱花隧道
- 适合散步和拍照
- 还有很多可爱的小店

## 美食推荐 🍜

1. **京料理**：精致的怀石料理
2. **抹茶甜品**：各种抹茶冰淇淋和蛋糕
3. **豆腐料理**：清淡健康的京料理

## 小贴士 💡

- 提前预订酒店
- 带上充电宝拍照
- 穿舒适的鞋子
`,
    itinerary: [
      {
        day: "Day 1",
        title: "抵达京都",
        activities: ["入住酒店", "逛锦市场", "晚餐"]
      },
      {
        day: "Day 2",
        title: "岚山一日游",
        activities: ["竹林", "天龙寺", "渡月桥"]
      },
      {
        day: "Day 3",
        title: "祇园与东山",
        activities: ["清水寺", "哲学之道", "二年坂三年坂"]
      }
    ],
    tips: [
      "建议3月底4月初前往",
      "早起可以避开人流",
      "记得带雨伞"
    ]
  },
  {
    id: "02-bali-tropical",
    title: "巴厘岛热带风情 | 浪漫海岛度假 🏝️",
    description: "在乌布的梯田中醒来，在金巴兰海滩看日落...",
    coverImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop",
    location: "巴厘岛",
    country: "印尼",
    date: "2026-03-20",
    tags: ["海岛", "度假", "冲浪"],
    readTime: "6 min",
    likes: 456,
    views: 2100,
    content: `
# 巴厘岛热带风情 🏝️

> 度假的正确打开方式

## 行程亮点

- 乌布梯田瑜伽🧘
- 金巴兰海滩日落🌅
- 蓝梦岛浮潜🤿
`,
    itinerary: [
      {
        day: "Day 1",
        title: "乌布探索",
        activities: ["梯田", "瑜伽课", "猴林"]
      },
      {
        day: "Day 2",
        title: "南部海滩",
        activities: ["冲浪", "SPA", "日落"]
      }
    ],
    tips: [
      "注意防晒",
      "带好防晒霜",
      "尊重当地宗教"
    ]
  },
  {
    id: "03-paris-romance",
    title: "巴黎漫游 | 浪漫之都的日与夜 🗼",
    description: "在埃菲尔铁塔下野餐，在塞纳河畔漫步...",
    coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop",
    location: "巴黎",
    country: "法国",
    date: "2026-02-10",
    tags: ["欧洲", "城市", "浪漫"],
    readTime: "10 min",
    likes: 520,
    views: 2800,
    content: `
# 巴黎漫游 🗼

> 世界上最浪漫的城市
`,
    itinerary: [
      { day: "Day 1", title: "市区经典", activities: ["埃菲尔铁塔", "香榭丽舍"] },
      { day: "Day 2", title: "艺术之旅", activities: ["卢浮宫", "奥赛博物馆"] }
    ],
    tips: ["带好信用卡", "学会基本法语"]
  },
  {
    id: "04-taipei-food",
    title: "台北美食之旅 | 吃货的天堂 🍜",
    description: "从夜市到米其林，探索台湾的美食宇宙...",
    coverImage: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&h=600&fit=crop",
    location: "台北",
    country: "台湾",
    date: "2026-01-25",
    tags: ["美食", "夜市", "文化"],
    readTime: "5 min",
    likes: 380,
    views: 1650,
    content: `# 台北美食之旅 🍜`,
    itinerary: [
      { day: "Day 1", title: "夜市探索", activities: ["士林夜市", "饶河街夜市"] },
      { day: "Day 2", title: "老街美食", activities: ["迪化街", "大稻埕"] }
    ],
    tips: ["带好健胃消食片", "夜市要晚上去"]
  },
  {
    id: "05-new-zealand",
    title: "新西兰南北岛 | 中土世界的奇幻之旅 🏔️",
    description: "霍比屯的绿意，皇后镇的天空，遇见纯净的中土世界...",
    coverImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&h=600&fit=crop",
    location: "新西兰",
    country: "新西兰",
    date: "2025-12-15",
    tags: ["自然", "探险", "电影"],
    readTime: "12 min",
    likes: 620,
    views: 3200,
    content: `# 新西兰奇幻之旅 🏔️`,
    itinerary: [
      { day: "Day 1-3", title: "北岛", activities: ["奥克兰", "霍比屯", "萤火虫洞"] },
      { day: "Day 4-7", title: "南岛", activities: ["皇后镇", "米佛峡湾", "瓦纳卡"] }
    ],
    tips: ["租车最好", "带好防晒和保暖"]
  },
  {
    id: "06-singapore",
    title: "新加坡都市游 | 狮城的多面魅力 🌴",
    description: "从滨海湾到小印度，探索这座花园城市的现代与传统...",
    coverImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop",
    location: "新加坡",
    country: "新加坡",
    date: "2025-11-20",
    tags: ["城市", "美食", "现代化"],
    readTime: "7 min",
    likes: 290,
    views: 1400,
    content: `# 新加坡都市游 🌴`,
    itinerary: [
      { day: "Day 1", title: "市区打卡", activities: ["鱼尾狮", "滨海湾", "金沙"] },
      { day: "Day 2", title: "文化探索", activities: ["小印度", "牛车水", "克拉码头"] }
    ],
    tips: ["室内很冷", "带好防晒"]
  }
]

export function getPostById(id: string): Post | undefined {
  return posts.find(post => post.id === id)
}

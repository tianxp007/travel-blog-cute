import { useState } from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import AboutPage from './pages/AboutPage'

type Page = 'home' | 'post' | 'about'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [currentPost, setCurrentPost] = useState<string | null>(null)

  const navigateTo = (page: Page, postId?: string) => {
    setCurrentPage(page)
    if (page === 'post' && postId) {
      setCurrentPost(postId)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* 背景装饰 */}
      <div className="bg-decorations">
        <span className="cloud" style={{ top: '10%', left: '5%' }}>☁️</span>
        <span className="cloud" style={{ top: '20%', right: '10%', animationDelay: '1s' }}>☁️</span>
        <span className="cloud" style={{ top: '50%', left: '15%', animationDelay: '2s' }}>☁️</span>
        <span className="cloud" style={{ top: '70%', right: '20%', animationDelay: '3s' }}>☁️</span>
        <span style={{ position: 'absolute', top: '15%', right: '30%', fontSize: '30px', animation: 'float 3s ease-in-out infinite' }}>✈️</span>
        <span style={{ position: 'absolute', top: '35%', left: '10%', fontSize: '24px', animation: 'float 4s ease-in-out 1s infinite' }}>🎈</span>
        <span style={{ position: 'absolute', top: '60%', right: '8%', fontSize: '28px', animation: 'float 3.5s ease-in-out 0.5s infinite' }}>🌟</span>
        <span style={{ position: 'absolute', top: '80%', left: '25%', fontSize: '20px', animation: 'float 4.5s ease-in-out 2s infinite' }}>⭐</span>
      </div>
      
      {/* 导航栏 */}
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      
      {/* 主内容区 */}
      <main className="flex-1 pt-16 relative z-10">
        {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
        {currentPage === 'post' && currentPost && <PostPage postId={currentPost} />}
        {currentPage === 'about' && <AboutPage />}
      </main>
    </div>
  )
}

export default App

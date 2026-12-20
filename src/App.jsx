import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeRibbon from './components/MarqueeRibbon'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  // Dynamically resolve canonical & og:url tags for any deployment domain (Vercel, custom domain)
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', currentUrl)

    let ogUrl = document.querySelector('meta[property="og:url"]')
    if (!ogUrl) {
      ogUrl = document.createElement('meta')
      ogUrl.setAttribute('property', 'og:url')
      document.head.appendChild(ogUrl)
    }
    ogUrl.setAttribute('content', currentUrl)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] overflow-x-clip">
        <Navbar />
        <main>
          <Hero />
          <MarqueeRibbon />
          <Projects />
          <About />
          <Skills />
          <Services />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  )
}

export default App

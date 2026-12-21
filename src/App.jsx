import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import ScrollBackdrop from './components/ScrollBackdrop'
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
      <div className="relative min-h-screen bg-[#090B10] text-[#F1F5F9] overflow-x-clip">
        <ScrollBackdrop />
        <div className="relative z-10">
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
        </div>
        <ScrollToTop />
      </div>
    </MotionConfig>
  )
}

export default App

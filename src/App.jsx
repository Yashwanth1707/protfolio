import { MotionConfig } from 'framer-motion'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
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
import WaterRipples from './components/WaterRipples'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={180}>
        <div className="relative min-h-screen bg-background text-foreground overflow-x-clip">
          <ScrollBackdrop />
          <WaterRipples />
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
          <Toaster />
        </div>
      </TooltipProvider>
    </MotionConfig>
  )
}

export default App

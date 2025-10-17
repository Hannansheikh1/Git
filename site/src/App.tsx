import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import './App.css'
import './index.css'
import { ThemeProvider, useTheme } from './components/ThemeProvider'
import Home from './routes/Home'
import Services from './routes/Services'
import Portfolio from './routes/Portfolio'
import About from './routes/About'
import Contact from './routes/Contact'

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const width = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 })
  return (
    <motion.div className="scroll-progress" style={{ scaleX: width, transformOrigin: '0% 0%' }} />
  )
}

function Cursor() {
  useEffect(() => {
    const dot = document.createElement('div')
    const ring = document.createElement('div')
    dot.className = 'cursor-dot'
    ring.className = 'cursor-ring'
    document.body.appendChild(dot)
    document.body.appendChild(ring)

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0)`
    }
    const raf = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`
      requestAnimationFrame(raf)
    }
    window.addEventListener('mousemove', onMove)
    const id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('mousemove', onMove)
      dot.remove(); ring.remove()
    }
  }, [])
  return null
}

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    })
    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])
}

function Nav() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header style={{ position: 'fixed', top: 16, left: 0, right: 0, zIndex: 1000 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.02em' }}>
          <span style={{ color: 'var(--text)' }}>Nova</span><span style={{ color: 'var(--neon)' }}>Wave</span>
        </Link>
        <nav style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/about">About</Link>
          <Link to="/contact" className="button">Start a Project</Link>
          <button onClick={toggleTheme} className="button" style={{ background: 'transparent', color: 'var(--text)', boxShadow: 'inset 0 0 0 2px var(--neon)' }}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.03))' }}>
      <div className="container" style={{ display: 'grid', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>
            Nova<span style={{ color: 'var(--neon)' }}>Wave</span>
          </div>
          <a className="button" href="#contact">Let’s talk</a>
        </div>
        <div style={{ color: 'var(--muted)' }}>© {new Date().getFullYear()} NovaWave Studio. All rights reserved.</div>
      </div>
    </footer>
  )
}

// routes are imported from ./routes/*

export default function App() {
  useLenis()
  const location = useLocation()
  return (
    <ThemeProvider>
        <ScrollProgressBar />
        <Cursor />
        <Nav />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/services" element={<Page><Services /></Page>} />
            <Route path="/portfolio" element={<Page><Portfolio /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
          </Routes>
        </AnimatePresence>
        <Footer />
    </ThemeProvider>
  )
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

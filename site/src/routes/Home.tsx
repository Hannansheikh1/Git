import { motion } from 'framer-motion'
import { AnimatedText } from '../components/AnimatedText'
import { MagneticButton } from '../components/MagneticButton'
import { TiltCard } from '../components/TiltCard'
import { Reveal } from '../components/Reveal'
import { Parallax } from '../components/Parallax'
import { CanvasParticles } from '../components/CanvasParticles'
import { CaseStudyCarousel } from '../components/CaseStudyCarousel'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main>
      <section className="section" style={{ position: 'relative', paddingTop: 160, paddingBottom: 120 }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <motion.div
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0.9, scale: 1.02 }}
            transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            style={{ position: 'absolute', width: 800, height: 800, top: -200, right: -100, filter: 'blur(100px)', background: 'radial-gradient(circle at 30% 30%, rgba(0,229,255,0.5), transparent 60%)' }}
          />
          <motion.div
            initial={{ opacity: 0.4, scale: 1 }}
            animate={{ opacity: 0.7, scale: 1.04 }}
            transition={{ duration: 7, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            style={{ position: 'absolute', width: 900, height: 900, bottom: -300, left: -100, filter: 'blur(110px)', background: 'radial-gradient(circle at 70% 70%, rgba(255,179,0,0.4), transparent 60%)' }}
          />
          <CanvasParticles />
        </div>
        <div className="container" style={{ position: 'relative' }}>
          <AnimatedText text={'We Design, Develop, and\nDrive Digital Growth'} className="headline-xl" />
          <div style={{ height: 16 }} />
          <p className="subhead">A premium IT and AI studio crafting cinematic web experiences that convert.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
            <MagneticButton>Start a Project</MagneticButton>
            <Link to="/portfolio" className="button" style={{ background: 'transparent', color: 'var(--text)', boxShadow: 'inset 0 0 0 2px var(--neon)' }}>Discover our work</Link>
          </div>
          <div style={{ color: 'var(--muted)', marginTop: 12 }}>Scroll to explore</div>
        </div>
      </section>

      <div className="divider-wave" />

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="headline-xl" style={{ fontSize: '48px' }}>What we do</h2>
          </Reveal>
          <div style={{ height: 16 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {[
              { title: 'Digital Marketing', copy: 'Full-funnel campaigns that scale your growth.' },
              { title: 'Web & Mobile Applications', copy: 'Delightful, robust products engineered for speed.' },
              { title: 'SEO & Performance Marketing', copy: 'Technical SEO, content, and conversion science.' },
              { title: 'E-commerce Development', copy: 'High-converting storefronts and custom platforms.' },
              { title: 'IT & AI Solutions', copy: 'Automation, infrastructure, and applied AI.' },
            ].map((s, i) => (
              <TiltCard key={s.title} style={{ padding: 22, minHeight: 180 }}>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <div style={{ fontWeight: 700, fontSize: 20 }}>{s.title}</div>
                  <div style={{ color: 'var(--text-dim)', marginTop: 8 }}>{s.copy}</div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="headline-xl" style={{ fontSize: '48px' }}>Capabilities</h2>
          </Reveal>
          <div style={{ height: 12 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {['Strategy', 'Design', 'Engineering'].map((cap, idx) => (
              <Parallax key={cap} speed={-0.05 * (idx + 1)}>
                <div className="glass" style={{ padding: 20, minHeight: 120 }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{cap}</div>
                  <div style={{ color: 'var(--text-dim)' }}>Workshops, systems, and delivery.</div>
                </div>
              </Parallax>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="section">
        <div className="container">
          <Reveal>
            <h2 className="headline-xl" style={{ fontSize: '48px' }}>Selected work</h2>
          </Reveal>
          <div style={{ height: 8 }} />
          <CaseStudyCarousel />
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 16, placeItems: 'center', textAlign: 'center' }}>
          <Reveal>
            <h3 className="headline-xl" style={{ fontSize: '40px', maxWidth: 820 }}>Let’s build something remarkable</h3>
          </Reveal>
          <MagneticButton>Book a discovery call</MagneticButton>
        </div>
      </section>
    </main>
  )
}

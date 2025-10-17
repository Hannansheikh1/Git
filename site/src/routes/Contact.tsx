import { MagneticButton } from '../components/MagneticButton'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div>
          <h1 className="headline-xl" style={{ fontSize: '64px' }}>Contact</h1>
          <p className="subhead">Let’s map your next growth curve.</p>
          <form className="glass" style={{ display: 'grid', gap: 12, padding: 16, marginTop: 12 }} onSubmit={(e) => e.preventDefault()}>
            <label>
              <div style={{ color: 'var(--text-dim)', fontSize: 14 }}>Your name</div>
              <input style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }} />
            </label>
            <label>
              <div style={{ color: 'var(--text-dim)', fontSize: 14 }}>Email</div>
              <input type="email" style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }} />
            </label>
            <label>
              <div style={{ color: 'var(--text-dim)', fontSize: 14 }}>Project details</div>
              <textarea rows={5} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }} />
            </label>
            <div>
              <MagneticButton type="submit">Send request</MagneticButton>
            </div>
          </form>
        </div>
        <div style={{ position: 'relative', minHeight: 420 }}>
          <motion.div
            initial={{ opacity: 0.4, scale: 1 }}
            animate={{ opacity: 0.8, scale: 1.05 }}
            transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: 0, borderRadius: 16, background: 'radial-gradient(600px 400px at 20% 20%, rgba(0,229,255,0.25), transparent 60%), radial-gradient(600px 400px at 80% 80%, rgba(255,179,0,0.2), transparent 60%)', filter: 'blur(40px)' }}
          />
          <div className="glass" style={{ position: 'absolute', inset: 0, borderRadius: 16 }} />
        </div>
      </div>
    </main>
  )
}

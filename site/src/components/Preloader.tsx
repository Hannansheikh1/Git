import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function waitForFonts(): Promise<void> {
  if (document.fonts && 'ready' in document.fonts) {
    return (document.fonts as any).ready?.then(() => undefined)
  }
  return Promise.resolve()
}

export function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    let mounted = true
    const timer = (ms: number) => new Promise((r) => setTimeout(r, ms))
    Promise.all([waitForFonts(), timer(800)])
      .then(() => mounted && setDone(true))
    return () => { mounted = false }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed', inset: 0, background: 'var(--bg)', color: 'var(--text)',
            display: 'grid', placeItems: 'center', zIndex: 20000,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'grid', gap: 12, placeItems: 'center' }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              style={{
                width: 64, height: 64, borderRadius: 999,
                border: '3px solid rgba(255,255,255,0.12)',
                borderTopColor: 'var(--neon)'
              }}
            />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.1em' }}>
              Nova<span style={{ color: 'var(--neon)' }}>Wave</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

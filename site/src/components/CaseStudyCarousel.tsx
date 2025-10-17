import { motion } from 'framer-motion'

const items = Array.from({ length: 8 }).map((_, i) => ({
  title: `Case Study ${i + 1}`,
  subtitle: 'E-commerce, Web, Performance',
}))

export function CaseStudyCarousel() {
  return (
    <div style={{ overflow: 'hidden' }}>
      <motion.div drag="x" dragConstraints={{ left: -800, right: 0 }} style={{ display: 'flex', gap: 16, cursor: 'grab', paddingBottom: 8 }}>
        {items.map((it, idx) => (
          <motion.div key={idx} whileHover={{ y: -6 }} className="glass" style={{ minWidth: 320, aspectRatio: '16/10', display: 'grid', alignContent: 'flex-end', padding: 16, background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(255,255,255,0.04))' }}>
            <div style={{ fontWeight: 700 }}>{it.title}</div>
            <div style={{ color: 'var(--text-dim)' }}>{it.subtitle}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

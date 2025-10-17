import { motion } from 'framer-motion'

const projects = Array.from({ length: 12 }).map((_, i) => ({
  title: `Project ${i + 1}`,
  tag: ['Web', 'App', 'E-comm', 'AI'][i % 4],
}))

export default function Portfolio() {
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container" style={{ display: 'grid', gap: 16 }}>
        <h1 className="headline-xl" style={{ fontSize: '64px' }}>Case Studies</h1>
        <div style={{ columnCount: 3, columnGap: 16 }}>
          {projects.map((p, idx) => (
            <motion.div key={idx} whileHover={{ y: -6 }} className="glass" style={{ breakInside: 'avoid', marginBottom: 16, padding: 16, minHeight: 160, background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(255,255,255,0.02))' }}>
              <div style={{ fontWeight: 700 }}>{p.title}</div>
              <div style={{ color: 'var(--text-dim)' }}>{p.tag}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}

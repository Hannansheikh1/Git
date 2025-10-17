import { motion } from 'framer-motion'

const services = [
  { title: 'Digital Marketing', copy: 'Paid, social, lifecycle, and analytics.' },
  { title: 'Web & Mobile Applications', copy: 'React Native, PWAs, and bespoke systems.' },
  { title: 'SEO & Performance Marketing', copy: 'Technical audits, content engines, CRO.' },
  { title: 'E-commerce Development', copy: 'Headless storefronts and platform integrations.' },
  { title: 'IT & AI Solutions', copy: 'MLOps, automation, infra, and data engineering.' },
]

export default function Services() {
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container" style={{ display: 'grid', gap: 20 }}>
        <h1 className="headline-xl" style={{ fontSize: '64px' }}>Our Services</h1>
        <div style={{ display: 'grid', gap: 16 }}>
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ x: i % 2 ? 60 : -60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="glass" style={{ padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 22 }}>{s.title}</div>
              <div style={{ color: 'var(--text-dim)' }}>{s.copy}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}

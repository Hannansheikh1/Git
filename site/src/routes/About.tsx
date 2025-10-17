import { TiltCard } from '../components/TiltCard'
import { Reveal } from '../components/Reveal'

const team = [
  { name: 'Ava Chen', role: 'Creative Director' },
  { name: 'Liam Patel', role: 'Tech Lead' },
  { name: 'Sofia Rivera', role: 'Growth Strategist' },
  { name: 'Noah Kim', role: 'Senior Engineer' },
]

export default function About() {
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container" style={{ display: 'grid', gap: 20 }}>
        <Reveal>
          <h1 className="headline-xl" style={{ fontSize: '64px' }}>About Us</h1>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {team.map((m) => (
            <TiltCard key={m.name} style={{ padding: 16, minHeight: 200 }}>
              <div style={{ height: 140, borderRadius: 12, background: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(255,255,255,0.05))', marginBottom: 12 }} />
              <div style={{ fontWeight: 700 }}>{m.name}</div>
              <div style={{ color: 'var(--text-dim)' }}>{m.role}</div>
            </TiltCard>
          ))}
        </div>
      </div>
    </main>
  )
}

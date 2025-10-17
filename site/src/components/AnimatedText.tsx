import { motion, type Variants, type Transition } from 'framer-motion'

export function AnimatedText({ text, delay = 0, as: Tag = 'h1', className = '' }: { text: string; delay?: number; as?: any; className?: string }) {
  const characters = Array.from(text)
  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.02, delayChildren: delay } as Transition },
  }
  const child: Variants = {
    hidden: { y: '100%', opacity: 0 },
    show: { y: '0%', opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as any } },
  }
  return (
    <motion.div variants={container} initial="hidden" animate="show" style={{ overflow: 'hidden' }}>
      <Tag className={className} style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}>
        {characters.map((char, i) => (
          <motion.span key={i} variants={child} style={{ display: 'inline-block' }}>{char}</motion.span>
        ))}
      </Tag>
    </motion.div>
  )
}

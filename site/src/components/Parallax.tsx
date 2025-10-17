import { motion, useScroll, useTransform } from 'framer-motion'

export function Parallax({ speed = -0.2, children, style, className = '' }: { speed?: number; children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, (v) => v * speed)
  return (
    <motion.div style={{ y, willChange: 'transform', ...style }} className={className}>
      {children}
    </motion.div>
  )
}

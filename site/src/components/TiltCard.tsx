import { useEffect, useRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

export function TiltCard({ children, className = '', style, ...rest }: HTMLMotionProps<'div'>) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const relX = e.clientX - rect.left
      const relY = e.clientY - rect.top
      const pctX = relX / rect.width - 0.5
      const pctY = relY / rect.height - 0.5
      const rotX = pctY * -8
      const rotY = pctX * 12
      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    }
    const reset = () => { el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)' }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', reset)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', reset) }
  }, [])

  return (
    <motion.div ref={ref} className={`glass ${className}`} style={{ transformStyle: 'preserve-3d', ...style }} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }} {...rest}>
      {children}
    </motion.div>
  )
}

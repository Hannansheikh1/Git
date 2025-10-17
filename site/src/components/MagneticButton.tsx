import { useEffect, useRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

export function MagneticButton({ children, className = '', ...rest }: HTMLMotionProps<'button'>) {
  const ref = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const strength = 24
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const relX = e.clientX - (rect.left + rect.width / 2)
      const relY = e.clientY - (rect.top + rect.height / 2)
      const moveX = (relX / rect.width) * strength
      const moveY = (relY / rect.height) * strength
      el.style.transform = `translate(${moveX}px, ${moveY}px)`
    }
    const reset = () => {
      el.style.transform = 'translate(0, 0)'
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', reset)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', reset)
    }
  }, [])

  return (
    <motion.button ref={ref} whileTap={{ scale: 0.98 }} className={`button ${className}`} {...rest}>
      {children}
    </motion.button>
  )
}

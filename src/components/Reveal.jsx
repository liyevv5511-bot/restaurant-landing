import { motion } from 'framer-motion'

// Reusable on-scroll fade/slide-up wrapper.
// Usage: <Reveal delay={0.1}><h2>…</h2></Reveal>
export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}

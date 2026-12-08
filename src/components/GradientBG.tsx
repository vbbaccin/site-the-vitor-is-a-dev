import { motion } from 'framer-motion'

export function GradientBG() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="grid-fade absolute inset-0 opacity-60" />

      <motion.div
        className="floating-orb absolute -left-20 top-10 h-72 w-72 rounded-full bg-neon-green/10 blur-3xl"
        animate={{ x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="floating-orb absolute right-0 top-24 h-80 w-80 rounded-full bg-neon-lime/10 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(95,211,191,0.14),transparent_55%)]"
        animate={{ opacity: [0.7, 1, 0.75] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

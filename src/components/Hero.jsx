import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hero, restaurant } from '../data/content'

// Stagger children fade-in on load
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src={hero.image}
        alt={hero.imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {/* Dark overlay for legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80"
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-px relative z-10 flex flex-col items-center text-center"
      >
        <motion.p
          variants={item}
          className="eyebrow mb-4 text-terracotta-300"
        >
          {restaurant.concept}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-tight text-cream-50 sm:text-6xl lg:text-7xl"
        >
          {hero.heading}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-lg text-cream-100/90"
        >
          {hero.subheading}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#menu" className="btn-primary">
            View Menu
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#contact" className="btn-ghost">
            Book a Table
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

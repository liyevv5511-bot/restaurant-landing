import Reveal from './Reveal'
import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="container-px scroll-mt-20 py-24 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <Reveal className="order-1 lg:order-none">
          <div className="relative">
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-xl"
            />
            {/* Decorative offset frame */}
            <div
              className="absolute -bottom-4 -right-4 -z-10 hidden h-full w-full rounded-2xl border-2 border-terracotta-200 lg:block"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <p className="eyebrow mb-3">Our Story</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
              A room built for lingering.
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/80">
            {about.story.map((paragraph, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05} as="p">
                {paragraph}
              </Reveal>
            ))}
          </div>

          {/* Highlight stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
            {about.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.15 + i * 0.08}>
                <div className="border-l-2 border-terracotta-200 pl-4">
                  <div className="font-display text-3xl font-bold text-terracotta-600">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-charcoal/70">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

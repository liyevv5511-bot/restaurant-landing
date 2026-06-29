import { Star, Quote } from 'lucide-react'
import Reveal from './Reveal'
import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section className="scroll-mt-20 bg-charcoal py-24 text-cream-50 lg:py-32">
      <div className="container-px">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow mb-3 text-terracotta-300">Kind Words</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              What Guests Say
            </h2>
          </Reveal>
        </div>

        {/* Review cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl bg-cream-50/5 p-8 ring-1 ring-cream-50/10">
                <Quote
                  className="h-8 w-8 text-terracotta-400"
                  aria-hidden="true"
                />
                {/* Star rating */}
                <div
                  className="mt-4 flex gap-1"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s < t.rating
                          ? 'fill-terracotta-400 text-terracotta-400'
                          : 'text-cream-50/30'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-cream-100/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 font-display text-lg font-semibold">
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

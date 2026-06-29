import Reveal from './Reveal'
import { menu } from '../data/content'

export default function Menu() {
  return (
    <section
      id="menu"
      className="scroll-mt-20 bg-cream-50 py-24 lg:py-32"
    >
      <div className="container-px">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow mb-3">From the Kitchen</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Our Menu
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-charcoal/70">
              Seasonal, wood-fired, and made by hand. A taste of what we are
              serving right now.
            </p>
          </Reveal>
        </div>

        {/* Categories */}
        <div className="mt-16 space-y-16">
          {menu.map((section, sIndex) => (
            <div key={section.category}>
              <Reveal>
                <h3 className="mb-8 flex items-center gap-4 font-display text-2xl font-semibold text-terracotta-700">
                  {section.category}
                  <span className="h-px flex-1 bg-terracotta-200" />
                </h3>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 0.06}>
                    <article className="group h-full rounded-xl border border-cream-200 bg-cream-100 p-6 transition hover:-translate-y-1 hover:border-terracotta-200 hover:shadow-md">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-lg font-semibold text-charcoal">
                          {item.name}
                        </h4>
                        <span className="font-display text-lg font-semibold text-terracotta-600">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

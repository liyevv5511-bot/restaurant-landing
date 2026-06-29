import Reveal from './Reveal'
import { gallery } from '../data/content'

export default function Gallery() {
  return (
    <section id="gallery" className="container-px scroll-mt-20 py-24 lg:py-32">
      {/* Section header */}
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="eyebrow mb-3">A Look Inside</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Gallery
          </h2>
        </Reveal>
      </div>

      {/* Responsive image grid */}
      <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {gallery.map((image, i) => (
          <Reveal key={image.src} delay={(i % 4) * 0.06}>
            <figure className="group overflow-hidden rounded-xl">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

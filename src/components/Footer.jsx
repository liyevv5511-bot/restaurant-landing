import { Instagram, Facebook, Twitter, UtensilsCrossed } from 'lucide-react'
import { restaurant, navLinks } from '../data/content'

const socialIcons = [
  { Icon: Instagram, href: restaurant.social.instagram, label: 'Instagram' },
  { Icon: Facebook, href: restaurant.social.facebook, label: 'Facebook' },
  { Icon: Twitter, href: restaurant.social.twitter, label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream-100/80">
      <div className="container-px py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="flex items-center gap-2 font-display text-2xl font-bold text-cream-50"
            >
              <UtensilsCrossed className="h-6 w-6 text-terracotta-500" />
              {restaurant.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {restaurant.tagline} {restaurant.concept} in the heart of the
              city.
            </p>
            {/* Social */}
            <div className="mt-6 flex gap-3">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-cream-50/15 p-2.5 text-cream-100 transition hover:border-terracotta-500 hover:text-terracotta-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-terracotta-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Visit
            </h3>
            <address className="mt-4 space-y-2 text-sm not-italic">
              <p>{restaurant.address}</p>
              <p>
                <a
                  href={restaurant.phoneHref}
                  className="transition hover:text-terracotta-400"
                >
                  {restaurant.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${restaurant.email}`}
                  className="transition hover:text-terracotta-400"
                >
                  {restaurant.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-cream-50/10 pt-8 text-center text-xs text-cream-100/50">
          © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

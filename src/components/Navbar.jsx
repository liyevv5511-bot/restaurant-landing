import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react'
import { navLinks, restaurant } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile menu state
  const [scrolled, setScrolled] = useState(false) // adds background after scroll

  // Toggle a solid background once the user scrolls past the hero top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu after navigating
  const handleNavClick = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-cream-100/95 shadow-sm backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-20 items-center justify-between">
        {/* Logo / name */}
        <a
          href="#home"
          onClick={handleNavClick}
          className={`flex items-center gap-2 font-display text-xl font-bold tracking-tight transition-colors ${
            scrolled || open ? 'text-charcoal' : 'text-cream-50'
          }`}
        >
          <UtensilsCrossed
            className="h-5 w-5 text-terracotta-600"
            aria-hidden="true"
          />
          {restaurant.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-terracotta-600 ${
                  scrolled ? 'text-charcoal' : 'text-cream-50'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn-primary">
              Reserve a Table
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className={`md:hidden ${
            scrolled || open ? 'text-charcoal' : 'text-cream-50'
          }`}
        >
          {open ? (
            <X className="h-7 w-7" />
          ) : (
            <MenuIcon className="h-7 w-7" />
          )}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-cream-200 bg-cream-100 md:hidden"
          >
            <ul className="container-px flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="block rounded-lg px-2 py-3 text-base font-medium text-charcoal hover:bg-cream-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="btn-primary w-full"
                >
                  Reserve a Table
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

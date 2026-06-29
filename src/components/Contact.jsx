import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
import { restaurant } from '../data/content'

const initialForm = {
  name: '',
  email: '',
  date: '',
  guests: '2',
  message: '',
}

// Lightweight client-side validation. Returns an { field: message } object.
function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.date) errors.date = 'Please choose a date.'
  if (!form.guests || Number(form.guests) < 1) {
    errors.guests = 'Add at least one guest.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear a field's error as the user corrects it
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      // No real backend — just show the success state.
      setSubmitted(true)
      setForm(initialForm)
    }
  }

  // Shared input styling
  const inputClass = (field) =>
    `w-full rounded-lg border bg-cream-50 px-4 py-3 text-sm text-charcoal placeholder-charcoal/40 transition focus:border-terracotta-500 focus:outline-none focus:ring-1 focus:ring-terracotta-500 ${
      errors[field] ? 'border-terracotta-600' : 'border-cream-200'
    }`

  return (
    <section id="contact" className="container-px scroll-mt-20 py-24 lg:py-32">
      {/* Section header */}
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="eyebrow mb-3">Reservations</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Book a Table
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-charcoal/70">
            Tell us when you are coming and we will have a table ready.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* ---- Reservation form ---- */}
        <Reveal>
          <div className="rounded-2xl border border-cream-200 bg-cream-100 p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                // Success state
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-terracotta-600" />
                  <h3 className="mt-4 font-display text-2xl font-bold">
                    Reservation Requested!
                  </h3>
                  <p className="mt-2 max-w-sm text-charcoal/70">
                    Thank you. We have received your request and will confirm
                    your table by email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mt-6"
                  >
                    Book Another
                  </button>
                </motion.div>
              ) : (
                // Form
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass('name')}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-terracotta-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass('email')}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-terracotta-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Date + Guests */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="date"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Date
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={handleChange}
                        className={inputClass('date')}
                        aria-invalid={!!errors.date}
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs text-terracotta-700">
                          {errors.date}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Guests
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className={inputClass('guests')}
                      >
                        {Array.from({ length: 10 }).map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} {i === 0 ? 'guest' : 'guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Message <span className="text-charcoal/40">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Allergies, special occasion, seating preference…"
                      className={inputClass('message')}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Request Reservation
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* ---- Details + map ---- */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-6">
            {/* Contact details */}
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-600" />
                <div>
                  <p className="font-semibold">Find us</p>
                  <p className="text-charcoal/70">{restaurant.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-600" />
                <div>
                  <p className="font-semibold">Call us</p>
                  <a
                    href={restaurant.phoneHref}
                    className="text-charcoal/70 hover:text-terracotta-600"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-600" />
                <div>
                  <p className="font-semibold">Opening hours</p>
                  <ul className="text-charcoal/70">
                    {restaurant.hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex justify-between gap-6 sm:justify-start"
                      >
                        <span>{h.days}</span>
                        <span className="tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>

            {/* Map placeholder (swap for a real embed when ready) */}
            <div className="relative mt-auto min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-cream-200 bg-cream-200">
              <iframe
                title={`Map showing ${restaurant.name}`}
                className="h-full min-h-[220px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.681%2C45.515%2C-122.665%2C45.525&layer=mapnik"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

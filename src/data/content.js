// =============================================================================
// SITE CONTENT — edit everything here. No need to touch the components.
// =============================================================================

// -- Restaurant identity ------------------------------------------------------
export const restaurant = {
  name: 'Osteria Lumina',
  tagline: 'Where tradition meets fire.',
  concept: 'Modern wood-fired Italian',
  address: '142 Vine Street, Portland, OR 97204',
  phone: '(503) 555-0142',
  phoneHref: 'tel:+15035550142',
  email: 'ciao@osterialumina.com',
  hours: [
    { days: 'Monday – Thursday', time: '11:00 – 22:00' },
    { days: 'Friday – Saturday', time: '11:00 – 23:00' },
    { days: 'Sunday', time: '11:00 – 21:00' },
  ],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
  },
}

// -- Navigation links ---------------------------------------------------------
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

// -- Hero ---------------------------------------------------------------------
export const hero = {
  image:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80',
  imageAlt: 'A rustic wooden table set with Italian dishes and glasses of wine',
  heading: 'Osteria Lumina',
  subheading:
    'Wood-fired plates, natural wine, and the warm glow of a room that feels like home.',
}

// -- About --------------------------------------------------------------------
export const about = {
  image:
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Chef plating a dish in a warm open kitchen',
  story: [
    'Lumina began with a single wood-fired oven and a simple belief: great Italian food is about generosity. We cook the way our grandparents did — slowly, seasonally, and with our hands.',
    'Every morning we source from local farms and the coast, then let the fire do the rest. The result is honest food with a modern soul, served in a room built for lingering.',
  ],
  stats: [
    { value: '20+', label: 'Years at the oven' },
    { value: '100%', label: 'Fresh local produce' },
    { value: 'Award', label: 'Winning head chef' },
  ],
}

// -- Menu ---------------------------------------------------------------------
// Add or remove categories and items freely.
export const menu = [
  {
    category: 'Starters',
    items: [
      {
        name: 'Burrata & Heirloom Tomato',
        description: 'Creamy burrata, basil oil, sourdough crostini.',
        price: '$16',
      },
      {
        name: 'Wood-Fired Focaccia',
        description: 'Rosemary, sea salt, first-press olive oil.',
        price: '$9',
      },
      {
        name: 'Calamari Fritti',
        description: 'Lightly fried, lemon aioli, charred chili.',
        price: '$15',
      },
    ],
  },
  {
    category: 'Mains',
    items: [
      {
        name: 'Margherita Lumina',
        description: 'San Marzano, fior di latte, basil, 90-second char.',
        price: '$18',
      },
      {
        name: 'Tagliatelle al Ragù',
        description: 'Hand-cut pasta, slow-braised beef & pork ragù.',
        price: '$24',
      },
      {
        name: 'Branzino al Forno',
        description: 'Whole sea bass, fennel, salsa verde, lemon.',
        price: '$32',
      },
    ],
  },
  {
    category: 'Desserts',
    items: [
      {
        name: 'Tiramisù della Casa',
        description: 'Espresso-soaked savoiardi, mascarpone, cocoa.',
        price: '$11',
      },
      {
        name: 'Affogato',
        description: 'Vanilla gelato drowned in hot espresso.',
        price: '$9',
      },
      {
        name: 'Olive Oil Cake',
        description: 'Citrus, almond, crème fraîche.',
        price: '$10',
      },
    ],
  },
]

// -- Gallery ------------------------------------------------------------------
export const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    alt: 'Wood-fired pizza fresh from the oven',
  },
  {
    src: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    alt: 'Plated pasta dish with fresh herbs',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    alt: 'Warm restaurant dining room at dusk',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    alt: 'Glasses of red and white wine on a table',
  },
  {
    src: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=800&q=80',
    alt: 'Fresh ingredients arranged on a wooden board',
  },
  {
    src: 'https://images.unsplash.com/photo-1533777324565-a040eb52facd?auto=format&fit=crop&w=800&q=80',
    alt: 'Espresso and dessert on a marble table',
  },
  {
    src: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=800&q=80',
    alt: 'Chef garnishing a plate in the kitchen',
  },
  {
    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=800&q=80',
    alt: 'Antipasti spread on a rustic table',
  },
]

// -- Testimonials -------------------------------------------------------------
export const testimonials = [
  {
    quote:
      'The best Italian I have had outside of Italy. The branzino alone is worth the trip.',
    name: 'Sofia R.',
    rating: 5,
  },
  {
    quote:
      'Warm, unpretentious, and every plate sings. We came for a birthday and stayed three hours.',
    name: 'Marcus T.',
    rating: 5,
  },
  {
    quote:
      'That wood-fired char on the Margherita is unreal. Already booked our next visit.',
    name: 'Priya N.',
    rating: 5,
  },
]

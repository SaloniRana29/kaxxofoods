// Central site configuration — update values here to reflect across the site.
export const siteConfig = {
  brand: 'KAXXO',
  tagline: 'Pure Taste. Authentic Aroma.',
  description:
    'Bring the rich flavors of India to your kitchen with KAXXO Premium Spices. Made with carefully selected ingredients and packed hygienically for every Indian family.',
  // Replace this number with the real WhatsApp Business number (international format, no +, no spaces).
  whatsappNumber: '919193440100',
  whatsappDisplayNumber: '+91 91934 40100',
  phone: '+91 91934 40100',
  email: 'kaxxospices@gmail.com',
  address: 'Vill. Piki, Saharanpur, Uttar Pradesh - 247001',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55890!2d77.5460!3d29.9680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb3bba50a2a55%3A0x74c5e2a7c7e93ba6!2sSaharanpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin',
  social: {
    instagram: 'https://instagram.com/Kaxxospices_',
    facebook: 'https://facebook.com/kaxxo',
    youtube: 'https://www.youtube.com/@KaxxoSpices',
    linkedin: 'https://linkedin.com/company/kaxxo',
  },
  currency: '₹',
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why KAXXO', href: '#why-kaxxo' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

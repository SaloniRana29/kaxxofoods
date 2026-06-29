import { Instagram,Youtube, Leaf } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Why KAXXO', href: '#why-kaxxo' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'Coriander Powder', href: '#products' },
      { label: 'Red Chilli Powder', href: '#products' },
      { label: 'Turmeric Powder', href: '#products' },
      { label: 'Shop All', href: '#products' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Refund Policy', href: '#' },
      { label: 'Shipping Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQs', href: '#faq' },
      { label: 'Track Order', href: '#' },
      { label: 'Bulk Orders', href: '#contact' },
      { label: 'WhatsApp Support', href: `https://wa.me/${siteConfig.whatsappNumber}` },
    ],
  },
];

const socials = [
  { Icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { Icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
  
];

export function Footer() {
  return (
    <footer className="bg-earth-dark text-cream/70">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <img
                src="/kaxxo-logo.png"
                alt="KAXXO logo"
                className="h-12 w-12 object-contain"
                loading="lazy"
              />
              <span className="font-heading text-2xl font-extrabold text-cream">
                {siteConfig.brand}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-cream/70 transition-all duration-300 hover:bg-spice-red hover:text-cream hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-cream">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-cream/60 transition-colors hover:text-turmeric"
                    >
                      <Leaf
                        size={10}
                        className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-cream/50">
            © 2026 {siteConfig.brand}. All Rights Reserved.
          </p>
          <p className="text-xs text-cream/40">
            Crafted with care for authentic Indian kitchens.
          </p>
        </div>
      </div>
    </footer>
  );
}

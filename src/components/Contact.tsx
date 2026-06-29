import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  // Facebook,
  Youtube,
  // Linkedin,
  Send,
  User,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { Button } from './Button';
import { useToast } from '../context/ToastContext';

const contactItems = [
  {
    icon: Phone,
    label: 'Business Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, '')}`,
    color: 'from-fresh to-fresh-dark',
  },
  {
    icon: MessageCircle,
    label: 'Business WhatsApp',
    value: siteConfig.whatsappDisplayNumber,
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
    color: 'from-spice-red to-spice-red-dark',
  },
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: 'from-gold to-gold-dark',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: siteConfig.address,
    href: '#',
    color: 'from-earth to-earth-dark',
  },
];

const socials = [
  { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  // { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
  // { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
];

export function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast('Thank you! We will respond within 24 hours.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-spice-red/5 blur-3xl" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Contact <span className="text-spice-red">Us</span>
            </>
          }
          subtitle="Have a question, feedback, or bulk order enquiry? We are here to help."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="glass-card space-y-4 p-6 sm:p-8"
            >
              <div>
                <label className="mb-1.5 block font-heading text-sm font-semibold text-earth-dark">
                  Your Name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-earth/40"
                  />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-earth/15 bg-white/60 py-3 pl-10 pr-4 text-sm text-earth-dark placeholder:text-earth/40 focus:border-spice-red focus:outline-none focus:ring-2 focus:ring-spice-red/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block font-heading text-sm font-semibold text-earth-dark">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-earth/40"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-earth/15 bg-white/60 py-3 pl-10 pr-4 text-sm text-earth-dark placeholder:text-earth/40 focus:border-spice-red focus:outline-none focus:ring-2 focus:ring-spice-red/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block font-heading text-sm font-semibold text-earth-dark">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Type your message..."
                  className="w-full rounded-xl border border-earth/15 bg-white/60 px-4 py-3 text-sm text-earth-dark placeholder:text-earth/40 focus:border-spice-red focus:outline-none focus:ring-2 focus:ring-spice-red/20"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">
                <Send size={16} />
                Send Message
              </Button>
            </form>
          </Reveal>

          {/* Info + Map */}
          <Reveal delay={0.1}>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-2xl border border-earth/10 bg-white p-4 shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1"
                    >
                      <span
                        className={`grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br ${item.color} text-cream transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-heading text-xs font-semibold uppercase tracking-wider text-earth/60">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-earth-dark break-words">
                          {item.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Location card */}
              <div className="relative overflow-hidden rounded-2xl border border-earth/10 bg-white shadow-soft p-5 flex gap-4 items-start">
                <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fresh to-fresh-dark text-cream shadow-soft">
                  <MapPin size={22} />
                </div>
                <div>
                  <div className="font-heading text-xs font-semibold uppercase tracking-wider text-earth/60 mb-1">Our Location</div>
                  <div className="font-heading text-sm font-bold text-earth-dark">KAXXO Spices</div>
                  <div className="text-sm text-earth/70 mt-0.5 leading-relaxed">
                    Vill. Piki, Saharanpur<br />
                    Uttar Pradesh – 247001
                  </div>
                  <a
                    href="https://maps.google.com/?q=Village+Piki+Saharanpur+Uttar+Pradesh+247001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-fresh hover:text-fresh-dark transition-colors"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Socials */}
              <div className="flex items-center gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      whileHover={{ y: -4, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-spice-red to-spice-red-dark text-cream shadow-soft"
                    >
                      <Icon size={18} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

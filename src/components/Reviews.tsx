import { motion } from 'framer-motion';
import { Star, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';

const whatsappReviewUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  'Hello KAXXO, I tried your spices and would love to share my feedback!',
)}`;

const reasons = [
  { emoji: '🌿', text: '100% Pure & Natural spices' },
  { emoji: '🏆', text: 'FSSAI certified quality' },
  { emoji: '📦', text: 'Hygienically sealed packaging' },
  { emoji: '🚀', text: 'Fast home delivery' },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      className="section-padding bg-gradient-cream relative overflow-hidden"
    >
      <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-turmeric/10 blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 h-64 w-64 rounded-full bg-fresh/8 blur-3xl pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Customer Reviews"
          title={
            <>
              Be Our{' '}
              <span className="text-spice-red">First Reviewer!</span>
            </>
          }
          subtitle="KAXXO is a brand new launch — we are just getting started! Be the first to try our premium spices and share your experience with the world."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 items-center max-w-5xl mx-auto">
          {/* Left — visual + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 sm:p-10 text-center shadow-soft-lg"
          >
            {/* Star animation */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Star
                    size={36}
                    className="text-turmeric/30 fill-turmeric/20"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-spice-red/10 to-turmeric/20"
            >
              <Sparkles size={36} className="text-spice-red" />
            </motion.div>

            <h3 className="font-heading text-xl font-bold text-earth-dark sm:text-2xl">
              No reviews yet — yours will be the first!
            </h3>
            <p className="mt-3 text-earth/70 leading-relaxed text-sm sm:text-base">
              We just launched KAXXO Premium Spices and we are proud of every
              pack we ship. Try it, love it, and help us spread the word.
            </p>

            <a
              href={whatsappReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block"
            >
              <Button variant="whatsapp">
                <MessageCircle size={18} />
                Share Your Feedback
                <ArrowRight size={16} />
              </Button>
            </a>

            <p className="mt-4 text-xs text-earth/50">
              Share via WhatsApp — takes less than a minute!
            </p>
          </motion.div>

          {/* Right — why trust us */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div className="glass-card p-6 shadow-soft">
              <h3 className="font-heading text-lg font-bold text-earth-dark mb-1">
                Why trust KAXXO?
              </h3>
              <p className="text-sm text-earth/60 mb-5">
                No fake reviews, no inflated numbers. Just honest, pure spices
                backed by these promises:
              </p>
              <div className="space-y-3">
                {reasons.map((r, i) => (
                  <motion.div
                    key={r.text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-xl bg-cream/60 px-4 py-3"
                  >
                    <span className="text-xl">{r.emoji}</span>
                    <span className="font-heading text-sm font-semibold text-earth-dark">
                      {r.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FSSAI badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card p-5 shadow-soft flex items-center gap-4"
            >
              <div className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fresh to-fresh-dark text-cream font-heading font-extrabold text-xs text-center leading-tight shadow-soft">
                FSSAI<br />LIC.
              </div>
              <div>
                <div className="font-heading text-sm font-bold text-earth-dark">
                  FSSAI Licensed Brand
                </div>
                <div className="text-xs text-earth/60 mt-0.5">
                  Lic. No.: 22726400000545 · Certified for quality & safety
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

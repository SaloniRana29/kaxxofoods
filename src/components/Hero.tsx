import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from './Button';

// Floating spice particle config
const particles = [
  { emoji: '🟡', x: '8%', y: '20%', delay: 0, duration: 6, size: 'text-3xl' },
  { emoji: '🔴', x: '85%', y: '15%', delay: 1.2, duration: 7, size: 'text-2xl' },
  { emoji: '🟢', x: '12%', y: '70%', delay: 0.8, duration: 5.5, size: 'text-2xl' },
  { emoji: '🟠', x: '78%', y: '65%', delay: 1.8, duration: 6.8, size: 'text-3xl' },
  { emoji: '🟡', x: '45%', y: '12%', delay: 2.2, duration: 6, size: 'text-xl' },
  { emoji: '🔴', x: '90%', y: '45%', delay: 0.4, duration: 7.2, size: 'text-xl' },
  { emoji: '🟢', x: '5%', y: '45%', delay: 1.5, duration: 5.8, size: 'text-xl' },
  { emoji: '🟠', x: '50%', y: '80%', delay: 2.6, duration: 6.5, size: 'text-2xl' },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background image */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 -z-10"
      >
        <img
          src="/spice_bk.jpg"
          alt="Premium Indian spices with turmeric, coriander and red chilli in wooden bowls"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-earth-dark/85 via-earth/70 to-spice-red-dark/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-dark/90 via-transparent to-earth-dark/40" />
      </motion.div>

      {/* Floating spice particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute z-10 ${p.size}`}
          style={{ left: p.x, top: p.y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [20, -30, -50],
            x: [0, 15, -10, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.emoji}
        </motion.div>
      ))}

      {/* Floating decorative orbs */}
      <motion.div
        animate={{ y: [0, -40, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[10%] top-[20%] z-0 h-32 w-32 rounded-full bg-turmeric/20 blur-2xl"
      />
      <motion.div
        animate={{ y: [0, 50, 0], rotate: [0, -180, -360] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[8%] bottom-[20%] z-0 h-40 w-40 rounded-full bg-spice-red/20 blur-3xl"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4 py-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-earth-dark/40 px-5 py-2 backdrop-blur-md"
        >
          <Sparkles size={14} className="text-turmeric" />
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-turmeric">
            Premium Indian Spices
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-4xl sm:text-6xl lg:text-8xl font-extrabold leading-[1.05] text-cream text-shadow-soft max-w-5xl text-balance"
        >
          Pure Taste.{' '}
          <span className="bg-gradient-to-r from-turmeric via-gold-light to-turmeric bg-clip-text text-transparent">
            Authentic Aroma.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-cream/85 leading-relaxed"
        >
          Bring the rich flavors of India to your kitchen with KAXXO Premium
          Spices. Made with carefully selected ingredients and packed
          hygienically for every Indian family.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button variant="primary" onClick={() => scrollTo('#products')}>
            <ShoppingBag size={18} />
            Shop Now
          </Button>
          <Button
            variant="outline"
            className="!border-cream/60 !text-cream hover:!bg-cream hover:!text-earth-dark"
            onClick={() => scrollTo('#about')}
          >
            Explore Products
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-cream/70"
        >
          {['100% Pure', 'Hygienically Packed', 'Farm Fresh', 'Trusted Brand'].map(
            (badge) => (
              <div key={badge} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-turmeric" />
                <span className="font-heading text-xs font-medium uppercase tracking-wider sm:text-sm">
                  {badge}
                </span>
              </div>
            ),
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { duration: 1, delay: 1 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/80"
        aria-label="Scroll down"
      >
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border-2 border-cream/50 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-turmeric"
          />
        </span>
        <ChevronDown size={14} />
      </motion.button>
    </section>
  );
}

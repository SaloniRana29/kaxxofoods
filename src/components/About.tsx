import { motion } from 'framer-motion';
import {
  Leaf,
  Crown,
  Ban,
  ShieldCheck,
  Package,
  Flame,
  Sprout,
} from 'lucide-react';
import { aboutFeatures, stats } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { useCountUp, useInView } from '../hooks/useInView';

const iconMap: Record<string, typeof Leaf> = {
  Leaf,
  Crown,
  Ban,
  ShieldCheck,
  Package,
  Flame,
  Sprout,
};

function StatsRow() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((s, i) => (
        <StatCard key={s.label} {...s} start={inView} delay={i * 0.1} />
      ))}
    </div>
  );
}

function StatCard({
  value,
  suffix,
  label,
  start,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
  delay: number;
}) {
  const count = useCountUp(value, start);
  // For "0 additives" and "FSSAI" cards, show static display text
  const displayValue =
    label === 'Artificial Additives'
      ? 'ZERO'
      : label === 'FSSAI Licensed'
      ? '✓'
      : `${count}${suffix}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 text-center"
    >
      <div className="font-heading text-3xl font-extrabold text-spice-red sm:text-4xl">
        {displayValue}
      </div>
      <div className="mt-2 font-heading text-xs font-medium uppercase tracking-wider text-earth/70 sm:text-sm">
        {label}
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute -right-32 top-0 h-64 w-64 rounded-full bg-turmeric/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-spice-red/10 blur-3xl" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Our Story"
          title={<>About <span className="text-spice-red">KAXXO</span></>}
          subtitle="Crafted with tradition, packed with purity. Every spice tells a story of Indian heritage."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-gold/40" />
              <div className="relative overflow-hidden rounded-3xl shadow-soft-lg">
                <img
                  src="/spice_bk.jpg"
                  alt="Premium Indian spices displayed in wooden bowls"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-dark/50 to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -bottom-6 -right-4 sm:right-8"
              >
                <div className="glass-card flex items-center gap-3 p-4 shadow-soft-lg">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-fresh text-cream">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-earth-dark">
                      Hygienically Packed
                    </div>
                    <div className="text-xs text-earth/60">
                      Certified Quality
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.15}>
            <div>
              <p className="text-lg leading-relaxed text-earth/80">
                KAXXO mein humara ek hi belief hai — acha khana tab banta hai
                jab masale asli ho. Hum Uttar Pradesh ke khet se seedha aapki
                rasoi tak, 100% pure aur natural masale laate hain. Koi milawat
                nahi, koi artificial colour nahi — sirf sachcha swaad aur
                mehekti khushbu, har pack mein.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-2">
                {aboutFeatures.map((f, i) => {
                  const Icon = iconMap[f.icon] ?? Leaf;
                  return (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      whileHover={{ y: -4 }}
                      className="group flex items-center gap-3 rounded-2xl border border-gold/20 bg-white/60 p-4 backdrop-blur-sm transition-all duration-300 hover:shadow-soft"
                    >
                      <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br from-spice-red to-spice-red-dark text-cream transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Icon size={18} />
                      </span>
                      <span className="font-heading text-sm font-semibold text-earth-dark">
                        {f.title}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-20">
          <StatsRow />
        </div>
      </div>
    </section>
  );
}

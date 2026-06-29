import { motion } from 'framer-motion';
import {
  Leaf,
  Crown,
  Sprout,
  Ban,
  Wind,
  ShieldCheck,
  Truck,
  Heart,
} from 'lucide-react';
import { whyChooseFeatures } from '../data/content';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<string, typeof Leaf> = {
  Leaf,
  Crown,
  Sprout,
  Ban,
  Wind,
  ShieldCheck,
  Truck,
  Heart,
};

const gradientMap: Record<number, string> = {
  0: 'from-fresh to-fresh-dark',
  1: 'from-gold to-gold-dark',
  2: 'from-fresh-light to-fresh',
  3: 'from-spice-red to-spice-red-dark',
  4: 'from-turmeric to-gold',
  5: 'from-earth to-earth-dark',
  6: 'from-fresh to-turmeric',
  7: 'from-spice-red to-earth',
};

export function WhyKaxxo() {
  return (
    <section
      id="why-kaxxo"
      className="section-padding bg-gradient-cream relative overflow-hidden"
    >
      <div className="absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-fresh/8 blur-3xl pointer-events-none" />
      <div className="absolute -right-40 bottom-1/4 h-80 w-80 rounded-full bg-turmeric/10 blur-3xl pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Why Choose <span className="text-spice-red">KAXXO</span>
            </>
          }
          subtitle="Eight promises that make KAXXO the choice for pure, natural Indian spices."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseFeatures.map((f, i) => {
            const Icon = iconMap[f.icon] ?? Leaf;
            const gradient = gradientMap[i % 8];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-earth/8 bg-white p-6 shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1 hover:border-fresh/20"
              >
                <div
                  className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-30`}
                />
                <div
                  className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${gradient} text-cream shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-earth-dark">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-earth/65">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

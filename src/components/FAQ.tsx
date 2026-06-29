import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqs } from '../data/content';
import { SectionHeading } from './SectionHeading';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-fresh/5 blur-3xl" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Questions & Answers"
          title={
            <>
              Frequently Asked <span className="text-spice-red">Questions</span>
            </>
          }
          subtitle="Everything you need to know about KAXXO premium spices."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? 'border-spice-red/30 shadow-soft-lg'
                    : 'border-earth/10 shadow-soft'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle
                      size={18}
                      className={`flex-shrink-0 transition-colors duration-300 ${
                        isOpen ? 'text-spice-red' : 'text-earth/40'
                      }`}
                    />
                    <span className="font-heading text-base font-semibold text-earth-dark sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`grid h-7 w-7 flex-shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? 'bg-spice-red text-cream rotate-180'
                        : 'bg-cream text-earth'
                    }`}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-earth/75 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

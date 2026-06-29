import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, CheckCircle2, Bell } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export function Newsletter() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast('Successfully subscribed to KAXXO newsletter!', 'success');
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-spice px-6 py-12 text-center shadow-soft-lg sm:px-12 sm:py-16">
          {/* Decorative */}
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-turmeric/20 blur-2xl" />
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />
          <motion.div
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-8 top-8 hidden sm:block"
          >
            <Bell size={28} className="text-turmeric/60" />
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-cream/15 backdrop-blur-md"
            >
              <Mail size={28} className="text-cream" />
            </motion.div>

            <h2 className="font-heading text-2xl font-bold text-cream sm:text-3xl md:text-4xl">
              Stay Updated
            </h2>
            <p className="mt-3 mx-auto max-w-xl text-cream/80 text-sm sm:text-base">
              Subscribe to our newsletter for exclusive offers, new launches,
              and authentic Indian recipes delivered to your inbox.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-full bg-fresh px-6 py-4 text-cream shadow-soft-lg"
                >
                  <CheckCircle2 size={20} />
                  <span className="font-heading font-semibold">
                    You are subscribed! Welcome to KAXXO family.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-earth/40"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-full border-2 border-cream/20 bg-cream/10 py-3.5 pl-11 pr-4 text-sm text-cream backdrop-blur-md placeholder:text-cream/50 focus:border-cream/50 focus:outline-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-bold text-earth-dark shadow-gold transition-colors hover:bg-turmeric"
                  >
                    Subscribe
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="mt-4 text-xs text-cream/60">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

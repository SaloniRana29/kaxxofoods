import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useScrolled } from '../hooks/useScrolled';

export function FloatingButtons() {
  const scrolled = useScrolled(400);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(scrolled);
  }, [scrolled]);

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {show && (
          <motion.button
            key="top"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={scrollTop}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full bg-earth-dark text-cream shadow-soft-lg transition-colors hover:bg-spice-red"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, delay: 0.5 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft-lg"
      >
        <motion.span
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-[#25D366]"
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full ring-2 ring-[#25D366]/40"
        />
        <MessageCircle size={26} className="relative" fill="currentColor" />
      </motion.a>
    </div>
  );
}

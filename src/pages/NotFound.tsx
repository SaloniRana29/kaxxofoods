import { motion } from 'framer-motion';
import { Home, ChefHat } from 'lucide-react';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-4 text-center">
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-8"
      >
        <ChefHat size={80} className="text-spice-red" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-heading text-7xl font-extrabold text-spice-red sm:text-9xl"
      >
        404
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-4 font-heading text-xl font-bold text-earth-dark sm:text-2xl"
      >
        Oops! This spice is missing.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-2 max-w-md text-earth/70"
      >
        The page you are looking for might have been moved or does not exist.
        Let's get you back to the spices.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-8"
      >
        <Button variant="primary" onClick={() => (window.location.href = '/')}>
          <Home size={18} />
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
}

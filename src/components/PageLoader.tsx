import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[200] grid place-items-center bg-cream"
    >
      <div className="relative flex flex-col items-center gap-6">
        {/* Rotating spice ring */}
        <div className="relative h-24 w-24">
          <motion.span
            className="absolute inset-0 rounded-full border-4 border-spice-red/20 border-t-spice-red"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-2 rounded-full border-4 border-turmeric/20 border-t-turmeric"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <img
              src="/kaxxo-logo.png"
              alt="KAXXO logo"
              className="h-14 w-14 object-contain"
            />
          </div>
        </div>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center gap-2 text-earth"
        >
          <Loader2 size={16} className="animate-spin" />
          <span className="font-heading text-sm font-medium tracking-wide">
            Bringing spices to you...
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function LoadingSkeleton({ className = '' }: { className?: string }) {
  return <div className={`shimmer-bg rounded-2xl ${className}`} />;
}

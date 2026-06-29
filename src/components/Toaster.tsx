import { AnimatePresence, motion } from 'framer-motion';
import { Check, X, Info, Bell } from 'lucide-react';
import { useToast, type Toast } from '../context/ToastContext';

const config: Record<
  Toast['type'],
  { icon: typeof Check; bg: string; ring: string }
> = {
  success: { icon: Check, bg: 'bg-fresh', ring: 'ring-fresh/30' },
  error: { icon: X, bg: 'bg-spice-red', ring: 'ring-spice-red/30' },
  info: { icon: Info, bg: 'bg-gold', ring: 'ring-gold/30' },
};

export function Toaster() {
  const { toasts, dismissToast } = useToast();
  return (
    <div className="fixed inset-x-0 top-24 z-[120] flex flex-col items-center gap-2 px-4 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => {
          const { icon: Icon, bg, ring } = config[t.type];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className={`pointer-events-auto flex items-center gap-3 ${bg} text-white px-5 py-3 rounded-2xl shadow-soft-lg ring-4 ${ring}`}
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
                <Icon size={16} />
              </span>
              <span className="font-medium text-sm">{t.message}</span>
              <button
                onClick={() => dismissToast(t.id)}
                className="ml-1 text-white/70 hover:text-white"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// Named export to allow direct usage of the bell icon for future use.
export { Bell };

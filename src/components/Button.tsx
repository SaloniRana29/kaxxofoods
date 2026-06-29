import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'whatsapp' | 'ghost';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: 'btn-primary',
  gold: 'btn-gold',
  outline: 'btn-outline',
  whatsapp: 'btn-whatsapp',
  ghost:
    'inline-flex items-center justify-center gap-2 text-earth font-heading font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:bg-cream hover:scale-105',
};

export function Button({
  variant = 'primary',
  loading = false,
  children,
  className = '',
  disabled,
  ...rest
}: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`${variantClasses[variant]} relative overflow-hidden ${className}`}
      disabled={disabled || loading}
      {...(rest as Record<string, unknown>)}
    >
      {loading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </motion.button>
  );
}

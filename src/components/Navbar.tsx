import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  ShoppingBag,
  Sun,
  Moon,
  X,
  Leaf,
} from 'lucide-react';
import { useState } from 'react';
import { navLinks, siteConfig } from '../data/siteConfig';
import { useScrolled } from '../hooks/useScrolled';
import { useCart } from '../context/CartContext';
import { Button } from './Button';

export function Navbar({ toggleTheme, isDark }: { toggleTheme: () => void; isDark: boolean }) {
  const scrolled = useScrolled(40);
  const { totalCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-xl shadow-soft py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <nav className="container-custom flex items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-2"
            aria-label="KAXXO home"
          >
            <img
              src="/kaxxo-logo.png"
              alt="KAXXO logo"
              className="h-11 w-11 object-contain transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12"
              loading="eager"
            />
            <span
              className={`font-heading text-2xl font-extrabold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-earth-dark' : 'text-cream'
              }`}
            >
              {siteConfig.brand}
            </span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`group relative px-4 py-2 font-heading text-sm font-medium transition-colors duration-300 ${
                    scrolled ? 'text-earth' : 'text-cream/90'
                  } hover:text-spice-red`}
                >
                  {link.label}
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-spice-red transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${
                scrolled
                  ? 'text-earth hover:bg-cream'
                  : 'text-cream hover:bg-white/10'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? <Moon size={18} /> : <Sun size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={openCart}
              aria-label="Open cart"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${
                scrolled
                  ? 'text-earth hover:bg-cream'
                  : 'text-cream hover:bg-white/10'
              }`}
            >
              <ShoppingBag size={18} />
              {totalCount > 0 && (
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-spice-red px-1 text-[10px] font-bold text-cream"
                >
                  {totalCount}
                </motion.span>
              )}
            </button>

            <Button
              variant="primary"
              className="hidden md:inline-flex !px-6 !py-2.5 text-sm"
            >
              <Leaf size={16} />
              Buy Now
            </Button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
                scrolled ? 'text-earth' : 'text-cream'
              }`}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[95] bg-earth-dark/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 z-[96] h-full w-72 bg-cream shadow-soft-lg p-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-2xl font-extrabold text-spice-red">
                  {siteConfig.brand}
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <button
                      onClick={() => handleNav(link.href)}
                      className="w-full rounded-xl px-4 py-3 text-left font-heading text-base font-medium text-earth hover:bg-spice-red/10 hover:text-spice-red"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <Button
                variant="primary"
                className="mt-6 w-full"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .querySelector('#products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Leaf size={16} />
                Buy Now
              </Button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

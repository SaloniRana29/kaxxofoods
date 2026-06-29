import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import {
  buildWhatsAppOrderMessage,
  openWhatsApp,
  formatPrice,
} from '../utils/whatsapp';
import { Button } from './Button';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalMrp,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const handleCheckout = () => {
    if (items.length === 0) return;
    openWhatsApp(buildWhatsAppOrderMessage(items));
    showToast('Redirecting to WhatsApp to complete your order...', 'info');
  };

  const savings = totalMrp - subtotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[105] bg-earth-dark/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 z-[106] flex h-full w-full max-w-md flex-col bg-cream shadow-soft-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-earth/10 bg-white/60 px-6 py-5 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-spice-red" />
                <h2 className="font-heading text-xl font-bold text-earth-dark">
                  Your Cart
                </h2>
                <span className="ml-1 rounded-full bg-spice-red px-2 py-0.5 text-xs font-bold text-cream">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full text-earth hover:bg-spice-red/10 hover:text-spice-red"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-spice-red/10">
                    <ShoppingBag size={32} className="text-spice-red/60" />
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-earth-dark">
                      Your cart is empty
                    </p>
                    <p className="mt-1 text-sm text-earth/60">
                      Add some premium spices to get started!
                    </p>
                  </div>
                  <Button variant="outline" onClick={closeCart}>
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  <AnimatePresence>
                    {items.map((item) => {
                      const size = item.product.sizes.find(
                        (s) => s.weight === item.sizeWeight,
                      );
                      if (!size) return null;
                      const lineTotal = size.price * item.quantity;
                      return (
                        <motion.li
                          key={`${item.product.id}-${item.sizeWeight}`}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -40 }}
                          className="flex gap-3 rounded-2xl border border-earth/10 bg-white p-3 shadow-soft"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-20 w-20 flex-shrink-0 rounded-xl object-cover"
                            loading="lazy"
                          />
                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-heading text-sm font-bold text-earth-dark">
                                  {item.product.name}
                                </h4>
                                <span className="text-xs text-earth/60">
                                  {item.sizeWeight}
                                </span>
                              </div>
                              <button
                                onClick={() =>
                                  removeItem(item.product, item.sizeWeight)
                                }
                                aria-label="Remove item"
                                className="text-earth/40 hover:text-spice-red"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex items-center gap-1 rounded-full border border-earth/15 bg-cream p-0.5">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product,
                                      item.sizeWeight,
                                      item.quantity - 1,
                                    )
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-full hover:bg-spice-red hover:text-cream"
                                  aria-label="Decrease"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="w-7 text-center font-heading text-xs font-bold">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product,
                                      item.sizeWeight,
                                      item.quantity + 1,
                                    )
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-full hover:bg-spice-red hover:text-cream"
                                  aria-label="Increase"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <span className="font-heading text-sm font-bold text-spice-red">
                                {formatPrice(lineTotal)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-earth/10 bg-white/80 px-6 py-5 backdrop-blur-md">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-earth/70">
                    <span>Subtotal</span>
                    <span className="font-heading font-semibold text-earth-dark">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-fresh">
                      <span>You Save</span>
                      <span className="font-heading font-semibold">
                        -{formatPrice(savings)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-earth/10 pt-2 text-base">
                    <span className="font-heading font-bold text-earth-dark">
                      Total
                    </span>
                    <span className="font-heading text-xl font-extrabold text-spice-red">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <Button
                  variant="whatsapp"
                  className="mt-4 w-full"
                  onClick={handleCheckout}
                >
                  <MessageCircle size={18} />
                  Proceed to WhatsApp Order
                  <ArrowRight size={16} />
                </Button>

                <div className="mt-2 flex items-center justify-between">
                  <button
                    onClick={closeCart}
                    className="text-sm font-medium text-earth/70 hover:text-spice-red"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={clearCart}
                    className="text-sm font-medium text-earth/50 hover:text-spice-red"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

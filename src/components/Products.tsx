import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  MessageCircle,
  Plus,
  Minus,
  Check,
  Search,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import {
  buildProductWhatsAppMessage,
  openWhatsApp,
  formatPrice,
} from '../utils/whatsapp';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { Button } from './Button';

function ProductCard({
  product,
  onWishlist,
  isWishlisted,
}: {
  product: (typeof products)[number];
  onWishlist: (id: string) => void;
  isWishlisted: boolean;
}) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const size = product.sizes[sizeIdx];

  const handleAdd = () => {
    addItem(product, size.weight, qty);
    setAdded(true);
    showToast(`${product.name} (${size.weight}) added to cart`, 'success');
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    openWhatsApp(buildProductWhatsAppMessage(product, size.weight, qty));
  };

  const discount = Math.round(((size.mrp - size.price) / size.mrp) * 100);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-soft transition-shadow duration-300 hover:shadow-soft-lg"
    >
      {/* Wishlist */}
      <button
        onClick={() => onWishlist(product.id)}
        aria-label="Add to wishlist"
        className={`absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full backdrop-blur-md transition-all duration-300 ${
          isWishlisted
            ? 'bg-spice-red text-cream'
            : 'bg-white/80 text-earth hover:bg-spice-red hover:text-cream'
        }`}
      >
        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>

      {/* Discount badge */}
      {discount > 0 && (
        <div className="absolute left-4 top-4 z-20 rounded-full bg-fresh px-3 py-1 text-xs font-bold text-cream">
          {discount}% OFF
        </div>
      )}

      {/* Image */}
      <div
        className={`relative aspect-square overflow-hidden bg-gradient-to-br ${product.bgGradient}`}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          loading="lazy"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-dark/30 to-transparent" />
        {product.subtitle && (
          <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-3 py-1 font-heading text-xs font-semibold text-spice-red backdrop-blur-sm">
            {product.subtitle}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className="fill-turmeric text-turmeric"
            />
          ))}
          <span className="ml-1 text-xs text-earth/60">(128)</span>
        </div>

        <h3 className="font-heading text-lg font-bold text-earth-dark">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-earth/70">
          {product.description}
        </p>

        {/* Features */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <span
              key={f}
              className="rounded-full bg-fresh/10 px-2.5 py-0.5 text-[11px] font-medium text-fresh"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Combo items */}
        {product.isCombo && product.comboItems && (
          <div className="mt-3 rounded-xl border border-gold/30 bg-gold/10 px-3 py-2.5">
            <p className="mb-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-earth/60">Includes</p>
            <div className="flex flex-wrap gap-1.5">
              {product.comboItems.map((item) => (
                <span key={item} className="rounded-full bg-turmeric/20 px-2.5 py-0.5 text-[11px] font-semibold text-earth-dark">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Size selector */}
        <div className="mt-4">
          <div className="mb-2 font-heading text-xs font-semibold uppercase tracking-wider text-earth/60">
            Available Sizes
          </div>
          <div className="flex gap-2">
            {product.sizes.map((s, i) => (
              <button
                key={s.weight}
                onClick={() => setSizeIdx(i)}
                className={`flex-1 rounded-xl border-2 px-3 py-2 font-heading text-sm font-semibold transition-all duration-200 ${
                  sizeIdx === i
                    ? 'border-spice-red bg-spice-red text-cream'
                    : 'border-earth/15 text-earth hover:border-spice-red/50'
                }`}
              >
                {s.weight}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-end gap-2">
          <span className="font-heading text-2xl font-extrabold text-spice-red">
            {formatPrice(size.price)}
          </span>
          {size.mrp > size.price && (
            <span className="mb-0.5 text-sm text-earth/50 line-through">
              {formatPrice(size.mrp)}
            </span>
          )}
          {discount > 0 && (
            <span className="mb-0.5 text-sm font-semibold text-fresh">
              Save {formatPrice(size.mrp - size.price)}
            </span>
          )}
        </div>

        {/* Quantity selector */}
        <div className="mt-4 flex items-center gap-3">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-earth/60">
            Qty
          </span>
          <div className="flex items-center gap-1 rounded-full border border-earth/15 bg-cream p-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-spice-red hover:text-cream"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center font-heading text-sm font-bold text-earth-dark">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-spice-red hover:text-cream"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            variant="primary"
            className="flex-1 !px-4 !py-3 text-sm"
            onClick={handleAdd}
          >
            {added ? <Check size={16} /> : <ShoppingBag size={16} />}
            {added ? 'Added!' : 'Add to Cart'}
          </Button>
          <Button
            variant="whatsapp"
            className="flex-1 !px-4 !py-3 text-sm"
            onClick={handleBuyNow}
          >
            <MessageCircle size={16} />
            Buy Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export function Products() {
  const [query, setQuery] = useState('');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle?.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [query]);

  const toggleWishlist = (id: string) =>
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id],
    );

  return (
    <section id="products" className="section-padding bg-gradient-cream relative overflow-hidden">
      <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-spice-red/5 blur-3xl" />

      <div className="container-custom relative">
        <SectionHeading
          eyebrow="Our Products"
          title={<>Premium <span className="text-spice-red">Spices</span> Collection</>}
          subtitle="Each spice is carefully sourced, hygienically ground, and packed to lock in freshness and authentic aroma."
        />

        {/* Search bar */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-md items-center gap-2 rounded-full border border-earth/15 bg-white/80 px-5 py-3 shadow-soft backdrop-blur-md">
            <Search size={18} className="text-earth/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spices..."
              className="flex-1 bg-transparent font-body text-sm text-earth-dark placeholder:text-earth/40 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-earth/50 hover:text-spice-red"
                aria-label="Clear search"
              >
                <Plus size={16} className="rotate-45" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Product grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onWishlist={toggleWishlist}
                isWishlisted={wishlist.includes(p.id)}
              />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center text-earth/60">
            <p className="font-heading text-lg">No spices found matching "{query}"</p>
            <p className="mt-1 text-sm">Try a different search term.</p>
          </div>
        )}
      </div>
    </section>
  );
}

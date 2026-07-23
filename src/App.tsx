import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Star,
  Truck,
  ShieldCheck,
  Leaf,
  MessageCircle,
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Quote,
  Loader2,
} from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import {
  PRODUCTS,
  type Product,
  type ProductSize,
  WHATSAPP_NUMBER,
  formatINR,
} from './products';
import { supabase, type Review } from './supabase';
import ProductDetail from './ProductDetail';
import { ImGift } from 'react-icons/im';

const KAXXO_BASE = 'https://kaxxofoods.in';
const IMG = '/images';

const FEATURES = [
  { icon: Leaf, title: '100% Natural & Pure', text: 'No preservatives, no fillers — just nature.' },
  { icon: Sparkles, title: 'No Artificial Colours', text: 'We never add synthetic colours.' },
  { icon: ShieldCheck, title: 'Stone Ground Aroma', text: 'Aroma locked in through careful processing.' },
  { icon: Truck, title: 'Hygienically Packed', text: 'Packed in clean, certified facilities.' },
];

const WHY_KAXXO = [
  { icon: Leaf, title: 'Farm Fresh', text: 'Directly sourced from trusted Indian farms.' },
  { icon: ShieldCheck, title: 'FSSAI Licensed', text: 'Certified quality you can trust.' },
  { icon: Sparkles, title: 'Freshly Ground', text: 'Only the finest selected ingredients.' },
  { icon: Truck, title: 'Fast Delivery', text: 'Quick delivery to your doorstep.' },
];

const FAQS = [
  {
    q: 'Are KAXXO spices 100% pure?',
    a: 'Yes, all KAXXO spices are 100% pure and free from artificial colours, preservatives, and fillers. We are FSSAI licensed and source our ingredients from trusted Indian farms, processing them hygienically to retain natural aroma and purity.',
  },
  {
    q: 'What pack sizes are available?',
    a: 'Currently KAXXO spices are available in 200g and 500g packs. Each size is designed to suit both small and large family needs while maintaining freshness.',
  },
  {
    q: 'How should I store spices?',
    a: 'Store KAXXO spices in a cool, dry place away from direct sunlight. Keep them in an airtight container after opening to retain maximum freshness and aroma for longer.',
  },
  {
    q: 'Do you provide home delivery?',
    a: 'Yes, we provide home delivery across India. Orders placed via WhatsApp are processed quickly and delivered to your doorstep with care.',
  },
  {
    q: 'How can I order on WhatsApp?',
    a: 'Click the "Buy on WhatsApp" or "Chat on WhatsApp" button on any product, and a WhatsApp chat will open with your order details pre-filled. Complete the chat with our team and we will share payment and delivery details.',
  },
  {
    q: 'Is Cash on Delivery available?',
    a: 'Yes, Cash on Delivery (COD) is available. You can confirm COD availability for your area during the WhatsApp order conversation.',
  },
];

const ANNOUNCEMENTS = [
  'Extra 10% OFF on prepaid orders',
  'Free shipping on orders above ₹999',
  '100% Pure & Natural spices',
  'FSSAI certified quality',
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Why KAXXO', href: '#why-kaxxo' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Follow', href: '#follow' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

type CartLine = { product: Product; size: ProductSize; qty: number };

function buildWhatsAppMessage(cart: CartLine[]) {
  if (cart.length === 0) return '';
  let msg = 'Hello KAXXO! I want to order:\n\n';
  cart.forEach((line, i) => {
    msg += `${i + 1}. ${line.product.name}\n`;
    msg += ` Weight: ${line.size.weight}\n`;
    msg += ` Quantity: ${line.qty}\n`;
    msg += ` Price: ${formatINR(line.size.price * line.qty)}\n\n`;
  });
  const total = cart.reduce((s, l) => s + l.size.price * l.qty, 0);
  msg += `Total: ${formatINR(total)}\n\nshare payment details.`;
  return msg;
}

// ---------- components ----------

function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-forest-700 text-cream-100 text-xs sm:text-sm">
      <div className="flex items-center justify-center py-2">
        <span className="inline-flex items-center gap-2 tracking-wide">
          <Sparkles className="h-3.5 w-3.5 text-gold-400" />
          {ANNOUNCEMENTS[index]}
        </span>
      </div>
    </div>
  );
}
function Header({
  cartCount,
  onCartClick,
  onSearchClick,
  show,
}: {
  cartCount: number;
  onCartClick: () => void;
  onSearchClick: () => void;
  show: boolean;
}) {
  const [open, setOpen] = useState(false);
  
  return (
    <header
  className=""
>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={`${KAXXO_BASE}/kaxxo-logo.png`}
            alt="KAXXO"
            className="h-12 w-auto sm:h-14"
            loading="eager"
          />
          <div className="hidden sm:block">
  <h1 className="font-heading text-3xl font-bold text-forest-700 tracking-wide">
    KAXXO
  </h1>
  <p className="text-[11px] uppercase tracking-[3px] text-spice-500">
    Premium Spices
  </p>
</div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[15px] font-semibold text-forest-700 transition-all duration-300 hover:text-spice-500 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-spice-500 after:transition-all hover:after:w-full"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-spice-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
  onClick={onSearchClick}
  className="rounded-full p-2.5 text-forest-700 hover:bg-forest-100 transition-colors"
  aria-label="Search"
>
  <Search className="h-5 w-5" />
</button>
          <button
            onClick={onCartClick}
            className="relative rounded-full bg-forest-700 p-2.5 text-cream-100 hover:bg-forest-800 transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-spice-500 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen(true)}
            className="md:hidden rounded-full p-2 text-forest-700 hover:bg-forest-50"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-forest-900/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-cream-100 shadow-2xl transition-transform ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-forest-200 px-5 py-4">
            <span className="font-heading text-xl font-bold text-forest-700">Menu</span>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-forest-700 hover:bg-forest-50"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col px-5 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-forest-100 py-3 text-base font-medium text-forest-700 hover:text-spice-500"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

function HeroSlideshow() {
  const slides = [
    {
      image: `${IMG}/combo2.png`,
      eyebrow: 'Pure Taste. Authentic Aroma.',
      title: 'Premium Indian Spices',
      subtitle: 'Bring the rich flavours of India to your kitchen with KAXXO. Carefully selected ingredients, packed hygienically for every Indian family.',
      cta: 'Shop Now',
      href: '#products',
    },
    {
      image: `${IMG}/front1.png`,
      eyebrow: 'Farm Fresh · FSSAI Licensed',
      title: '100% Pure & Natural',
      subtitle: 'No artificial colours, no preservatives, no fillers. Just pure masala ground from the finest ingredients.',
      cta: 'Why KAXXO',
      href: '#why-kaxxo',
    },
    {
      image: `${IMG}/mirchii3.png`,
      eyebrow: 'Bold Red · Balanced Heat',
      title: 'KAXXO Lal Mirch',
      subtitle: 'Perfectly balanced heat and authentic taste in every pinch — sourced from premium Indian chilli farms.',
      cta: 'View Product',
      href: '#products',
    },
    {
      image: `${KAXXO_BASE}/ChatGPT_Image_Jun_25,_2026,_12_01_21_PM.png`,
      eyebrow: 'Best Value Combo',
      title: 'Dhaniya · Mirch · Haldi',
      subtitle: 'Teeno essential masale ek saath. Ghar ki rasoi ke liye the perfect combo pack — 3 × 200g of pure goodness.',
      cta: 'View Combo',
      href: '#products',
    },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section id="home" className="relative h-[85vh] min-h-[620px] w-full overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={s.image} alt={s.title} className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/85 via-forest-900/55 to-forest-900/20" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl text-cream-100 pl-2 lg:pl-6">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400 animate-fadeUp">
            <Leaf className="h-4 w-4" />
            {slides[active].eyebrow}
          </p>
          <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl animate-fadeUp">
            {slides[active].title}
          </h1>
          <p className="mt-5 max-w-md text-base text-cream-200/90 sm:text-lg animate-fadeUp">
            {slides[active].subtitle}
          </p>
          <a
            href={slides[active].href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-spice-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-spice-600/30 transition-all hover:bg-spice-600 hover:shadow-xl hover:shadow-spice-600/40"
          >
            {slides[active].cta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === active ? 'w-8 bg-gold-400' : 'w-2 bg-cream-100/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function FeaturesBar() {
  return (
    <section className="bg-forest-700 py-10 text-cream-100">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-600 text-gold-400">
              <f.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-lg font-semibold leading-tight">{f.title}</p>
              <p className="text-xs text-cream-200/80">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className={`mb-2 text-xs font-semibold uppercase tracking-widest ${light ? 'text-gold-400' : 'text-spice-500'}`}>
        {eyebrow}
      </p>
      <h2 className={`font-heading text-4xl font-bold sm:text-5xl ${light ? 'text-cream-100' : 'text-forest-700'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm sm:text-base ${light ? 'text-cream-200/80' : 'text-forest-600/80'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ProductCard({
  product,
  onAdd,
  onView,
}: {
  product: Product;
  onAdd: (p: Product, s: ProductSize) => void;
  onView: (p: Product) => void;
}) {
  const size = product.sizes[0];
  const off = Math.round(((size.mrp - size.price) / size.mrp) * 100);
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-cream-50 shadow-sm ring-1 ring-forest-100 transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-forest-200">
      <button onClick={() => onView(product)} className="relative aspect-[4/3] overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-spice-500 px-3 py-1 text-[11px] font-bold text-white shadow">
          {off}% OFF
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-forest-900/0 transition-colors group-hover:bg-forest-900/30">
          <span className="rounded-full bg-cream-100 px-4 py-2 text-xs font-semibold text-forest-700 opacity-0 transition-opacity group-hover:opacity-100">
            Quick View
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-forest-400">
          {product.subtitle}
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-forest-700">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-forest-600/80">{product.description}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <li key={f} className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-medium text-forest-600">
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-end gap-2">
          <span className="font-heading text-2xl font-bold text-forest-700">{formatINR(size.price)}</span>
          <span className="text-sm text-forest-400 line-through">{formatINR(size.mrp)}</span>
          <span className="ml-auto text-xs font-semibold text-spice-500">
            Save {formatINR(size.mrp - size.price)}
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-forest-200 px-4 py-2.5 text-sm font-semibold text-forest-700 transition-colors hover:bg-forest-50"
          >
            View Details
          </button>
          <button
            onClick={() => onAdd(product, size)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-4 py-2.5 text-sm font-semibold text-cream-100 transition-colors hover:bg-spice-500"
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function Products({
  onAdd,
  onView,
}: {
  onAdd: (p: Product, s: ProductSize) => void;
  onView: (p: Product) => void;
}) {
  const [search, setSearch] = useState("");

  return (
    <section id="products" className="bg-cream-100 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
       
          eyebrow="Our Collection"
          title="Authentic Spices, Pure Goodness"
          subtitle="Premium spices crafted for rich aroma, authentic flavour, and everyday cooking."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
  <ProductCard
    key={p.id}
    product={p}
    onAdd={onAdd}
    onView={onView}
  />
))}
        </div>
      </div>
    </section>
  );
}

function ProcessBanner() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={`${KAXXO_BASE}/spice_bk.jpg`}
        alt="Spices"
        className="h-[460px] w-full object-cover"
      />
      <div className="absolute inset-0 bg-forest-900/75" />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="max-w-3xl text-center text-cream-100">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-400">
            From Farm To Your Kitchen
          </p>
          <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
            Carefully sourced. Hygienically packed. Authentically Indian.
          </h2>
          <p className="mt-4 text-sm text-cream-200/85 sm:text-base">
            We never add synthetic colours. We never use fillers. Just pure, freshly ground spices that bring the real taste of India to every meal.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyKaxxo() {
  return (
    <section id="why-kaxxo" className="bg-cream-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why KAXXO"
          title="Trusted by Indian Families"
          subtitle="Four promises behind every pack of KAXXO spices."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_KAXXO.map((w) => (
            <div
              key={w.title}
              className="group rounded-2xl bg-cream-100 p-7 text-center shadow-sm ring-1 ring-forest-100 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-forest-700 text-gold-400 transition-colors group-hover:bg-spice-500 group-hover:text-white">
                <w.icon className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-xl font-bold text-forest-700">{w.title}</h3>
              <p className="mt-2 text-sm text-forest-600/80">{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    supabase
      .from('reviews')
      .select('id, product_id, name, city, rating, comment, created_at')
      // .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(9)
      .then(({ data }) => {
        if (!cancelled) {
          setReviews(data ?? []);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const avg = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <section id="reviews" className="bg-forest-700 py-20 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="More Than Just Reviews"
          title="Loved Across India"
          subtitle={
            reviews.length > 0
          ? "Verified Customer Reviews"
              : 'We just started — be the first to share your experience!'
          }
        />

        {loading ? (
          <div className="flex items-center justify-center gap-2 text-cream-200/80">
            <Loader2 className="h-6 w-6 animate-spin" /> Loading reviews…
          </div>
        ) : reviews.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl bg-forest-800/60 p-8 text-center ring-1 ring-forest-600/40">
            <Star className="mx-auto h-10 w-10 text-gold-400/60" />
            <p className="mt-3 font-heading text-xl font-semibold text-cream-100">
              Share Your Experience
            </p>
            <p className="mt-2 text-sm text-cream-200/80">
              Your feedback helps us improve and helps other customers choose the right product.
            </p>
            <a
              href="#products"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-spice-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-spice-600"
            >
              Browse Products <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="flex flex-col rounded-2xl bg-forest-800/60 p-6 ring-1 ring-forest-600/40 backdrop-blur"
              >
                <Quote className="h-8 w-8 text-gold-400/70" />
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < r.rating ? 'fill-gold-400 text-gold-400' : 'text-forest-500'}`}
                    />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-200/90">"{r.comment}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-forest-600/40 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-spice-500 font-heading text-lg font-bold text-white">
                    {r.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-cream-100">{r.name}</p>
                    <p className="text-xs text-cream-200/70">{r.city ?? 'India'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream-100 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Help Center" title="Frequently Asked Questions" />
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen ? 'border-forest-300 bg-cream-50' : 'border-forest-100 bg-cream-50'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-heading text-lg font-semibold text-forest-700">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-forest-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-forest-600/90">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FollowUs() {
  return (
    <section id="follow" className="bg-cream-50 py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 rounded-3xl bg-forest-700 px-6 py-8 text-center text-cream-100 shadow-lg sm:flex-row sm:justify-between sm:px-10 sm:text-left">
          <div>
            <h3 className="font-heading text-2xl font-bold sm:text-3xl">Follow KAXXO</h3>
            <p className="mt-1.5 text-sm text-cream-200/80">
              Recipes, spice tips & behind-the-scenes — tag us in your kitchen!
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="https://youtube.com/@Kaxxospices_"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-spice-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-spice-600"
            >
              <Youtube className="h-5 w-5" />
              YouTube
            </a>
            <a
              href="https://instagram.com/Kaxxospices_"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-spice-500 to-gold-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-105"
            >
              <Instagram className="h-5 w-5" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-cream-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Get In Touch" title="Talk To Us" subtitle="Order on WhatsApp or reach out — we're happy to help." />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <ContactRow icon={Phone} label="Phone" value="+91 91934 40100" />
            <ContactRow icon={Mail} label="Email" value="kaxxospices@gmail.com" />
            <ContactRow icon={MapPin} label="Address" value="Vill. Piki, Saharanpur, Uttar Pradesh – 247001" />
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-spice-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-spice-600/30 transition-colors hover:bg-spice-600"
            >
              <FaWhatsapp size={32} color="#25D366" />
              Chat on WhatsApp
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-md ring-1 ring-forest-100">
            <iframe
              title="KAXXO Location"
              src="https://www.google.com/maps?q=Saharanpur,Uttar%20Pradesh,247001&output=embed"
              className="h-72 w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-700 text-gold-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-forest-400">{label}</p>
        <p className="text-base font-medium text-forest-700">{value}</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-forest-800 text-cream-200/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <img src={`${KAXXO_BASE}/kaxxo-logo.png`} alt="KAXXO" className="h-12 w-auto bg-cream-100 rounded p-1" />
            <p className="mt-4 max-w-xs text-sm">
              Pure Taste. Authentic Aroma. Premium Indian spices made with purity, freshness and natural ingredients.
            </p>
            <div className="mt-5 flex gap-3">
              <SocialLink href="https://instagram.com/Kaxxospices_" icon={Instagram} label="Instagram" />
              <SocialLink href="https://facebook.com/kaxxo" icon={Facebook} label="Facebook" />
              <SocialLink href="https://youtube.com/@Kaxxospices_" icon={Youtube} label="YouTube" />
              <SocialLink href="https://linkedin.com/company/kaxxo" icon={Linkedin} label="LinkedIn" />
            </div>
          </div>

          <FooterCol
            title="Shop"
            links={[
              { label: 'Coriander Powder', href: '#products' },
              { label: 'Red Chilli Powder', href: '#products' },
              { label: 'Turmeric Powder', href: '#products' },
              { label: 'Combo Pack', href: '#products' },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: 'Why KAXXO', href: '#why-kaxxo' },
              { label: 'Reviews', href: '#reviews' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Contact', href: '#contact' },
            ]}
          />
          <FooterCol
            title="Policies"
            links={[
              { label: 'Refund Policy', href: '#' },
              { label: 'Terms & Conditions', href: '#' },
              { label: 'Track Order', href: '#' },
              { label: 'WhatsApp Support', href: `https://wa.me/${WHATSAPP_NUMBER}` },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-forest-700 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} KAXXO. All Rights Reserved.</p>
          <p>FSSAI Licensed · Made with care in India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-heading text-lg font-semibold text-cream-100">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm hover:text-gold-400 transition-colors">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 text-cream-200 transition-colors hover:bg-spice-500 hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

function CartDrawer({
  open,
  onClose,
  cart,
  onUpdateQty,
  onCheckout,
}: {
  open: boolean;
  onClose: () => void;
  cart: CartLine[];
  onUpdateQty: (i: number, qty: number) => void;
  onCheckout: () => void;
}) {
  const total = cart.reduce((s, l) => s + l.size.price * l.qty, 0);
  const savings = cart.reduce((s, l) => s + (l.size.mrp - l.size.price) * l.qty, 0);

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-forest-900/60 backdrop-blur-sm transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-[400px] max-w-[90%] flex-col bg-cream-100 shadow-2xl transition-transform ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-forest-200 px-5 py-4">
          <h3 className="font-heading text-xl font-bold text-forest-700">Your Cart</h3>
          <button onClick={onClose} aria-label="Close cart" className="rounded-full p-2 text-forest-700 hover:bg-forest-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-forest-300" />
            <p className="mt-4 font-heading text-xl font-semibold text-forest-700">Your cart is empty</p>
            <p className="mt-1 text-sm text-forest-500">Add some pure spices to get started.</p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-forest-700 px-6 py-2.5 text-sm font-semibold text-cream-100 hover:bg-forest-800"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.map((line, i) => (
                <div key={`${line.product.id}-${line.size.weight}`} className="flex gap-4 border-b border-forest-100 py-4">
                 <img
  src={line.product.image}
  alt={line.product.name}
  loading="lazy"
  decoding="async"
  className="h-20 w-20 rounded-lg object-cover"
/>
                  <div className="flex flex-1 flex-col">
                    <p className="font-heading text-base font-semibold text-forest-700">{line.product.name}</p>
                    <p className="text-xs text-forest-500">{line.size.weight}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-forest-200">
                        <button
                          onClick={() => onUpdateQty(i, line.qty - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-forest-700 hover:bg-forest-50"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{line.qty}</span>
                        <button
                          onClick={() => onUpdateQty(i, line.qty + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-forest-700 hover:bg-forest-50"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-heading text-base font-bold text-forest-700">
                        {formatINR(line.size.price * line.qty)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-forest-500">
  {formatINR(line.size.price)} × {line.qty}
</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-forest-200 px-5 py-4">
              {savings > 0 && (
                <div className="mb-2 flex items-center justify-between text-sm text-spice-600">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4" /> You Save
                  </span>
                  <span className="font-semibold">{formatINR(savings)}</span>
                </div>
              )}
              <div className="mb-4 flex items-center justify-between">
                <span className="font-heading text-lg font-semibold text-forest-700">Estimated total</span>
                <span className="font-heading text-2xl font-bold text-forest-700">{formatINR(total)}</span>
               
              </div>
              <button
                onClick={onCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-spice-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-spice-600/30 transition-colors hover:bg-spice-600"
              >
                <MessageCircle className="h-5 w-5" />
                Checkout on WhatsApp
              </button>
              <p className="mt-3 text-center text-xs text-forest-500">
                Extra 10% OFF on prepaid orders · Free shipping above ₹999
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function WhatsAppFab() {
  return (
    <>
      <a
        href="https://instagram.com/Kaxxospices_"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl transition-transform hover:scale-110"
      >
        <FaInstagram size={32} color="#E4405F" />
      </a>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl transition-transform hover:scale-110"
      >
        <FaWhatsapp size={32} color="#25D366" />
      </a>
    </>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartLine[]>(() => {
  return JSON.parse(localStorage.getItem("cart") || "[]");
});
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
   const [searchTerm, setSearchTerm] = useState("");


  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);

  const addToCart = (product: Product, size: ProductSize, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((l) => l.product.id === product.id && l.size.weight === size.weight);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { product, size, qty }];
    });
    window.dispatchEvent(
  new CustomEvent("cart:add", {
    detail: { name: product.name },
  })
);
    setCartOpen(true);
window.scrollTo({
  top: 0,
  behavior: "smooth",
});
  };

  const updateQty = (i: number, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((_, idx) => idx !== i);
      const next = [...prev];
      next[i] = { ...next[i], qty };
      return next;
    });
  };
  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

  const checkout = () => {
    if (cart.length === 0) return;
  const msg = buildWhatsAppMessage(cart);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  
  window.open(url, "_blank", "noopener,noreferrer");

  setCart([]);
  localStorage.removeItem("cart");
  setCartOpen(false);
};

  return (
    <div className="min-h-screen bg-cream-100 font-body text-forest-700">
      <AnnouncementBar />
      <Header
  cartCount={cartCount}
  onCartClick={() => setCartOpen(true)}
  onSearchClick={() => setSearchOpen(true)}
  show={true}
/>
        <main >
        <HeroSlideshow />
        <FeaturesBar />
        <Products onAdd={addToCart} onView={setActiveProduct} />
        <ProcessBanner />
        <WhyKaxxo />
        <Reviews />
        <FollowUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {searchOpen && (
  <div
  className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4"
  onClick={() => {
    setSearchOpen(false);
    setSearchTerm("");
  }}
>
   <div
  className="mt-20 w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl"
  onClick={(e) => e.stopPropagation()}
>
  <div className="relative">
    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

    <input
      autoFocus
      autoComplete="off"
      spellCheck={false}
      maxLength={50}
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value.trimStart())}
      onKeyDown={(e) => {
  if (e.key === "Escape") {
    setSearchOpen(false);
    setSearchTerm("");
  }

  if (e.key === "Enter") {
    const q = searchTerm.trim().toLowerCase();

    const first = PRODUCTS.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q))
    );

    if (first) {
      setActiveProduct(first);
      setSearchOpen(false);
      setSearchTerm("");
    }
  }
}}
  className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:border-green-700"
/>
{(() => {
  if (!searchTerm.trim()) return null;
  const filtered = PRODUCTS.filter((p) => {
    const q = searchTerm.toLowerCase();

    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.features.some((f) => f.toLowerCase().includes(q))
    );
  });
  if (filtered.length === 0) {
  return (
    <p className="p-4 text-center text-gray-500">
      No products found.
    </p>
  );
}
const results = filtered.slice(0, 6);

  return results.map((p) => (
        
          <button
            key={p.id}
            onClick={() => {
              setActiveProduct(p);
              setSearchOpen(false);
              setSearchTerm("");
            }}
            className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-gray-100"
          >
            <img
  src={p.image}
  alt={p.name}
  loading="lazy"
  className="h-14 w-14 rounded-lg object-cover"
/>
            <div className="text-left">
              <p className="font-semibold">{p.name}</p>
               <p className="text-sm text-gray-500">{p.subtitle}</p>
              <p className="text-xs text-gray-400 line-clamp-1">
  {p.description}
</p>
            </div>
          </button>
       ));
})()}
      </div>

      <button
  onClick={() => {
    setSearchOpen(false);
    setSearchTerm("");
  }}
        className="mt-4 w-full rounded-xl bg-forest-700 py-3 text-white"
      >
        Close
      </button>
    </div>
  </div>
)}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onCheckout={checkout}
      />
      {activeProduct && (
        <ProductDetail
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAdd={(p, s, q) => {
            addToCart(p, s, q);
            setActiveProduct(null);
          }}
         onProductSelect={setActiveProduct}
        />
      )}
      <WhatsAppFab />
    </div>
  );
}
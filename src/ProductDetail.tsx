import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Star,
  Heart,
  Share2,
  ShoppingBag,
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Leaf,
  Loader2,
} from 'lucide-react';
import {
  PRODUCTS,
  type Product,
  type ProductSize,
  WHATSAPP_NUMBER,
  formatINR,
} from './products';
import { supabase, type Review } from './supabase';
import imageCompression from "browser-image-compression";

type Props = {
  product: Product;
  onClose: () => void;
  onAdd: (p: Product, s: ProductSize, qty: number) => void;
  onProductSelect: (product: Product) => void;
};

export default function ProductDetail({
  product,
  onClose,
  onAdd,
  onProductSelect,
}: Props) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [wishlist, setWishlist] = useState<string[]>(() => {
  return JSON.parse(localStorage.getItem("wishlist") || "[]");
});

const isWishlisted = wishlist.includes(product.id);
  const size = product.sizes[0];
  const off = Math.round(((size.mrp - size.price) / size.mrp) * 100);

  useEffect(() => {
  let cancelled = false;

  const loadReviews = async () => {
    setLoadingReviews(true);

    const { data } = await supabase
      .from("reviews")
      .select(`
        id,
        product_id,
        name,
        city,
        rating,
        comment,
        created_at,
        review_images!review_images_review_id_fkey (
          id,
          image_url
        )
      `)
      .eq("product_id", product.id)
      .order("created_at", { ascending: false });

    if (!cancelled) {
      setReviews((data as Review[]) || []);
      setLoadingReviews(false);
    }
  };

  loadReviews();

  return () => {
    cancelled = true;
  };
}, [product.id]);

  const buyOnWhatsApp = () => {
    const msg = `Hello KAXXO! I want to order:\n\n${product.name}\n   Weight: ${size.weight}\n   Quantity: ${qty}\n   Price: ${formatINR(size.price * qty)}\n\nPlease share payment and delivery details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };
  const shareProduct = async () => {
  const url = window.location.href;

  if (navigator.share) {
    await navigator.share({
      title: product.name,
      text: product.subtitle,
      url,
    });
  } else {
    await navigator.clipboard.writeText(url);
    alert("Product link copied!");
  }
};
const toggleWishlist = () => {
  let updated: string[];

  if (isWishlisted) {
    updated = wishlist.filter((id) => id !== product.id);
  } else {
    updated = [...wishlist, product.id];
  }

  setWishlist(updated);
  localStorage.setItem("wishlist", JSON.stringify(updated));
};

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;
    const relatedProducts = PRODUCTS.filter(
  (p) => p.id !== product.id
).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-forest-900/70 backdrop-blur-sm p-0 sm:p-4">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-label="Close"
      />
    <div className="relative z-10 my-0 w-full max-w-5xl rounded-none bg-cream-50 shadow-2xl pb-24 md:pb-0 sm:my-8 sm:rounded-3xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-cream-100 text-forest-700 shadow hover:bg-spice-500 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-0 lg:grid-cols-2 lg:items-start">
          {/* Gallery */}
          <div className="bg-cream-100 p-5 sm:p-8">
            <div className="mb-4 flex justify-end gap-3">
  <button
    onClick={shareProduct}
    className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow hover:bg-forest-50"
  >
    <Share2 className="h-5 w-5 text-forest-700" />
  </button>

  <button
    onClick={toggleWishlist}
    className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow hover:bg-forest-50"
  >
    <Heart
      className={`h-5 w-5 ${
        isWishlisted ? "fill-red-500 text-red-500" : "text-forest-700"
      }`}
    />
  </button>
</div>
            <div className="group relative aspect-square overflow-hidden rounded-2xl bg-cream-200">
              <div className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/10 text-white text-sm font-semibold group-hover:flex">
  Hover to Zoom
</div>
              <img
                src={product.gallery[activeImg]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-125 cursor-zoom-in"
              />
              <span className="absolute left-4 top-4 rounded-full bg-spice-500 px-3 py-1 text-xs font-bold text-white shadow">
                {off}% OFF
              </span>
            </div>
            {product.gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-square overflow-hidden rounded-lg ring-2 transition-all ${
                      i === activeImg ? 'ring-forest-700' : 'ring-transparent hover:ring-forest-300'
                    }`}
                  >
                    <img src={g} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-forest-400">
              {product.subtitle}
            </p>
            <h2 className="mt-1 font-heading text-3xl font-bold text-forest-700 sm:text-4xl">
              {product.name}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
    🌿 100% Natural
  </span>

  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
    ⭐ Best Seller
  </span>
</div>

            <div className="mt-3 flex items-center gap-3">
 

  {reviews.length > 0 && (
    <span className="text-sm text-forest-500">
      {avgRating.toFixed(1)} · {reviews.length} review{reviews.length > 1 ? 's' : ''}
    </span>
  )}
</div>

            <p className="mt-4 text-sm leading-relaxed text-forest-600/90">
              {product.longDescription}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {product.features.map((f) => (
                <li
                  key={f}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-600"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-forest-500" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-end gap-3">
              <span className="font-heading text-4xl font-bold text-forest-700">
                {formatINR(size.price)}
              </span>
              <span className="text-lg text-forest-400 line-through">{formatINR(size.mrp)}</span>
              <span className="ml-auto rounded-full bg-spice-500/10 px-3 py-1 text-sm font-semibold text-spice-600">
                Save {formatINR(size.mrp - size.price)}
              </span>
            </div>
             <div className="mt-4 rounded-xl border border-forest-200 bg-forest-50 p-3">
  <p className="text-sm font-semibold text-forest-700">
    🚚 Estimated Delivery: <span className="text-spice-600">2–5 Days</span>
  </p>
  <p className="mt-1 text-xs text-forest-500">
    Free delivery on orders above ₹999.
  </p>
</div>
            <div className="mt-5 flex items-center gap-4">
              <span className="text-sm font-medium text-forest-600">Quantity</span>
              <div className="flex items-center gap-1 rounded-full border border-forest-200 bg-cream-100">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-forest-700 hover:bg-forest-50"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-semibold text-forest-700">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-forest-700 hover:bg-forest-50"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-sm text-forest-500">
                Total: <span className="font-semibold text-forest-700">{formatINR(size.price * qty)}</span>
              </span>
            </div>

            <div className="mt-6 flex flex-col md:flex-row gap-3">
              <button
                onClick={() => onAdd(product, size, qty)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-100 transition-colors hover:bg-forest-800"
              >
                <ShoppingBag className="h-5 w-5" />
                Add To Cart
              </button>
              <button

                onClick={buyOnWhatsApp}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-spice-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-spice-600"
              >
                <MessageCircle className="h-5 w-5" />
                Buy on WhatsApp
              </button>
             
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-forest-100 pt-5">
             <Trust icon={Leaf} label="100% Pure" />
             <Trust icon={ShieldCheck} label="FSSAI Licensed" />
             <Trust icon={Truck} label="Fast Delivery" />
             <Trust icon={Star} label="Top Rated" />
            </div>
          </div>
        </div>

        {/* Reviews section */}
        <div className="border-t border-forest-100 p-5 sm:p-8">
          <h3 className="font-heading text-2xl font-bold text-forest-700">
            Customer Reviews {reviews.length > 0 && `(${reviews.length})`}
          </h3>

          
          {loadingReviews ? (
  <div className="mt-4 flex items-center gap-2 text-forest-500">
    <Loader2 className="h-5 w-5 animate-spin" /> Loading reviews…
  </div>
) : reviews.length > 0 ? (
  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
    {reviews.map((r) => (
      <ReviewCard key={r.id} review={r} />

    ))}
  </div>
) : null}

          <ReviewForm
  productId={product.id}
  onSubmitted={async () => {
    const { data } = await supabase
      .from("reviews")
      .select(`
        id,
        product_id,
        name,
        city,
        rating,
        comment,
        created_at,
        review_images!review_images_review_id_fkey (
          id,
          image_url
        )
      `)
      .eq("product_id", product.id)
      .order("created_at", { ascending: false });

    if (data) {
      setReviews(data as Review[]);
    }
  }}
/>
          {relatedProducts.length > 0 && (
  <div className="border-t border-forest-100 p-5 pb-32 sm:p-8">
    <h3 className="font-heading text-2xl font-bold text-forest-700 mb-5">
      Related Products
    </h3>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {relatedProducts.map((p) => (
        <div
  key={p.id}
  onClick={() => onProductSelect(p)}
  className="cursor-pointer rounded-xl border border-forest-100 overflow-hidden bg-white transition hover:shadow-lg"
>
          <img
            src={p.gallery[0]}
            alt={p.name}
            className="h-40 w-full object-cover"
          />

          <div className="p-4">
            <h4 className="font-semibold text-forest-700">
              {p.name}
            </h4>

            <p className="mt-2 text-spice-600 font-bold">
              {formatINR(p.sizes[0].price)}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
{/* <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-forest-100 bg-cream-50 p-4 hidden md:block lg:hidden">
  <button
    onClick={() => onAdd(product, size, qty)}
    className="w-full rounded-full bg-forest-700 py-3 text-sm font-semibold text-white hover:bg-forest-800"
  >
    Add To Cart • {formatINR(size.price)}
  </button>
</div>
           */}
        </div>
      </div>
    </div>
  );
}

function Trust({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <Icon className="h-6 w-6 text-forest-500" />
      <span className="text-xs font-medium text-forest-600">{label}</span>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  return (
  <>
    <div className="rounded-xl bg-cream-100 p-5 ring-1 ring-forest-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 text-sm font-bold text-cream-100">
            {review.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-forest-700">{review.name}</p>
            {review.city && <p className="text-xs text-forest-500">{review.city}</p>}
          </div>
        </div>
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < review.rating ? 'fill-gold-400 text-gold-400' : 'text-forest-200'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-forest-600/90">
  {review.comment}
</p>

{review.review_images && review.review_images.length > 0 && (
  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
    {review.review_images.slice(0, 5).map((img, index) => (
      <div
        key={img.id}
        className="relative overflow-hidden rounded-xl border border-forest-200"
      >
        <img
  src={img.image_url}
  alt={`Review ${index + 1}`}
  onClick={() => setSelectedImage(img.image_url)}
  className="h-28 w-full cursor-pointer object-cover transition-transform duration-300 hover:scale-110"
/>

        {index === 4 && (review.review_images?.length ?? 0) > 5 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg font-bold text-white">
            +{(review.review_images?.length ?? 0) - 5}
          </div>
        )}
      </div>
    ))}
  </div>
)}

    </div>

    {selectedImage && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        onClick={() => setSelectedImage(null)}
      >
        <img
          src={selectedImage}
          alt="Review"
          className="max-h-[90vh] max-w-[90vw] rounded-xl"
        />
      </div>
    )}

  </>
);
}

function ReviewForm({
  productId,
  onSubmitted,
}: {
  productId: string;
  onSubmitted: () => void;
}) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [reviewImages, setReviewImages] = useState<File[]>([]);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setError('Please enter your name and review.');
      return;
    }
    setSubmitting(true);
    setError(null);
   let reviewId: number | null = null;

// Images will be uploaded after the review is created.

const { data: review, error: err } = await supabase

  .from("reviews")
  .insert({
    product_id: productId,
    name: name.trim(),
    city: city.trim() || null,
    rating,
    comment: comment.trim(),
  })
  .select()
  .single();
 


reviewId = review?.id ?? null;
setSubmitting(false);
setDone(true);
setName('');
setCity('');
setComment('');
setRating(5);
setReviewImages([]);
onSubmitted();
setTimeout(() => setDone(false), 4000);

if (reviewId && reviewImages.length > 0) {
  
  await Promise.all(
    reviewImages.map(async (image) => {
      const compressedImage = await imageCompression(image, {
  maxSizeMB: 0.3,
  maxWidthOrHeight: 1200,
  useWebWorker: true,
});
    const fileName = `${reviewId}-${Date.now()}-${image.name}`;

    const { error: uploadError } = await supabase.storage
      .from("review-images")
      .upload(fileName, compressedImage);
      if (uploadError) {
  alert(uploadError.message);
  console.error(uploadError);
  return;
}


    const { data } = supabase.storage
      .from("review-images")
      .getPublicUrl(fileName);

    await supabase.from("review_images").insert({
      review_id: reviewId,
      image_url: data.publicUrl,
    });
      })
  );
}
    
  };

  return (
    <form
      onSubmit={submit}
      className="mt-6 rounded-2xl bg-forest-700 p-5 text-cream-100 sm:p-6"
    >
      <h4 className="font-heading text-xl font-bold">Write a Review</h4>
      <p className="mt-1 text-sm text-cream-200/80">
        Share your experience with this product.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name *"
          className="rounded-lg border border-forest-600 bg-forest-800 px-4 py-2.5 text-sm text-cream-100 placeholder:text-cream-200/50 focus:border-gold-400 focus:outline-none"
        />
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City (optional)"
          className="rounded-lg border border-forest-600 bg-forest-800 px-4 py-2.5 text-sm text-cream-100 placeholder:text-cream-200/50 focus:border-gold-400 focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-cream-200">Your rating</p>
        <div className="mt-1 flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setHover(i + 1)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(i + 1)}
              aria-label={`${i + 1} star`}
            >
              <Star
                className={`h-7 w-7 transition-transform hover:scale-110 ${
                  i < (hover || rating)
                    ? 'fill-gold-400 text-gold-400'
                    : 'text-forest-500'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <textarea
      
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write your review here… *"
        rows={3}
        className="mt-4 w-full rounded-lg border border-forest-600 bg-forest-800 px-4 py-2.5 text-sm text-cream-100 placeholder:text-cream-200/50 focus:border-gold-400 focus:outline-none"
      />
      <div className="mt-3">
  <label className="block text-sm font-medium mb-1">
    Upload Photo (Optional)
  </label>

  <input
  type="file"
  accept="image/*"
  multiple
  onChange={(e) =>
    setReviewImages(Array.from(e.target.files || []).slice(0, 5))
  }
  className="w-full"
/>

{reviewImages.length > 0 && (
  <div className="mt-3 flex flex-wrap gap-2">
    {reviewImages.map((image, index) => (
      <div key={index} className="relative">
  <img
    src={URL.createObjectURL(image)}
    alt={`Preview ${index + 1}`}
    className="h-20 w-20 rounded-lg border border-forest-500 object-cover"
  />

  <button
    type="button"
    onClick={() =>
      setReviewImages((prev) => prev.filter((_, i) => i !== index))
    }
    className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white shadow"
  >
    ×
  </button>
</div>
    ))}
  </div>
)}
</div>

      {error && <p className="mt-2 text-sm text-spice-400">{error}</p>}

      <div className="mt-4 flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-spice-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-spice-600 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ChevronRight className="h-4 w-4" />}
          {submitting ? 'Submitting…' : 'Submit Review'}
        </button>
        {done && (
          <span className="inline-flex items-center gap-1.5 text-sm text-gold-400">
            <CheckCircle2 className="h-4 w-4" /> Thank you! Your review has been posted.
          </span>
        )}
      </div>
    </form>
  );
}

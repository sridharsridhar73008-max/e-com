import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Zap,
  Heart,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    addToCart,
    toggleWishlist,
    isWishlisted,
    addProductReview,
    currentUser,
  } = useStore();

  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [reviewAuthor, setReviewAuthor] = useState(currentUser?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || '');
      setQuantity(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#0B1120]">Product Not Found</h1>
        <p className="text-sm text-slate-500 mt-2">This item may have been removed from the catalog.</p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-[#F5B800] text-[#0B1120] text-sm font-extrabold"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .concat(products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId))
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, {
      color: selectedColor,
      size: selectedSize,
      quantity,
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      color: selectedColor,
      size: selectedSize,
      quantity,
      openDrawer: false,
    });
    navigate('/checkout');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    addProductReview(product.id, {
      author: reviewAuthor.trim() || 'Verified Shopper',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
    });
    setReviewTitle('');
    setReviewComment('');
  };

  return (
    <div className="bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link to="/" className="hover:text-[#0B1120]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop?category=${product.categoryId}`} className="hover:text-[#0B1120]">
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0B1120] font-semibold truncate">{product.name}</span>
        </nav>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square rounded-3xl bg-[#F8FAFC] border border-slate-200/80 overflow-hidden group">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#F5B800] text-[#0B1120] text-xs font-extrabold shadow-md">
                    Save {product.discountPercent}%
                  </span>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      onClick={() => setActiveImage(idx)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-[#F8FAFC] ${
                        activeImage === idx
                          ? 'border-[#F5B800] ring-2 ring-[#F5B800]/30'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1B2B4B]">
                    {product.brand}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      product.stock > 10
                        ? 'bg-[#10B981]/10 text-[#10B981]'
                        : 'bg-[#F5B800]/20 text-[#92400E]'
                    }`}
                  >
                    {product.stock > 10 ? 'In Stock · Ready to Ship' : `Only ${product.stock} left`}
                  </span>
                </div>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1120] tracking-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(product.rating)
                            ? 'fill-[#F5B800] text-[#F5B800]'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#0B1120]">
                    {product.rating.toFixed(1)}
                  </span>
                  <a href="#reviews" className="text-sm text-slate-500 hover:text-[#0B1120]">
                    ({product.reviewCount} verified reviews)
                  </a>
                </div>
              </div>

              <div className="flex items-baseline gap-3 pb-5 border-b border-slate-200">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1120]">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-slate-400 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F5B800]/20 text-[#92400E] text-xs font-extrabold">
                      {product.discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {product.colors.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="font-bold uppercase tracking-wider text-slate-500">Color</span>
                    <span className="font-bold text-[#0B1120]">{selectedColor}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          selectedColor === color.name
                            ? 'border-[#F5B800] bg-[#F5B800]/10 text-[#0B1120]'
                            : 'border-slate-200 text-[#0F172A] hover:border-slate-400'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-slate-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="font-bold uppercase tracking-wider text-slate-500">
                      Size / Option
                    </span>
                    <span className="font-bold text-[#0B1120]">{selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[56px] px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-[#0B1120] border-[#0B1120] text-[#F5B800]'
                            : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#0B1120]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                  <div className="inline-flex items-center border border-slate-300 rounded-xl h-12 bg-white">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 h-full text-slate-600 hover:text-[#0B1120] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-bold text-[#0B1120]">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                      className="px-3.5 h-full text-slate-600 hover:text-[#0B1120] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 h-12 px-6 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#F5B800]/25 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                      wishlisted
                        ? 'border-[#F5B800] bg-[#F5B800]/15 text-[#0B1120]'
                        : 'border-slate-300 text-[#0F172A] hover:border-[#0B1120]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${wishlisted ? 'fill-[#F5B800] text-[#F5B800]' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full h-12 rounded-xl bg-[#0B1120] hover:bg-[#111C33] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-[#F5B800]" />
                  Buy Now — Express Checkout
                </button>
              </div>

              {product.highlights.length > 0 && (
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1120]">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { icon: Truck, label: 'Free Express >$150' },
                  { icon: RotateCcw, label: '30-Day Returns' },
                  { icon: ShieldCheck, label: '2-Year Warranty' },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="flex flex-col items-center text-center p-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC]"
                  >
                    <b.icon className="w-4 h-4 text-[#F5B800] mb-1" />
                    <span className="text-[11px] font-bold text-[#0B1120]">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ratings & Reviews */}
        <section id="reviews" className="mt-14 pt-12 border-t border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B45309] mb-1">
                  Customer Feedback
                </p>
                <h2 className="font-display text-2xl font-extrabold text-[#0B1120]">
                  Ratings & Reviews
                </h2>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 flex items-center gap-6">
                <div className="text-center">
                  <p className="font-display text-4xl font-extrabold text-[#0B1120]">
                    {product.rating.toFixed(1)}
                  </p>
                  <div className="flex items-center justify-center gap-0.5 my-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[#F5B800] text-[#F5B800]" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">{product.reviewCount} reviews</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[
                    { star: 5, pct: 84 },
                    { star: 4, pct: 12 },
                    { star: 3, pct: 3 },
                    { star: 2, pct: 1 },
                    { star: 1, pct: 0 },
                  ].map((row) => (
                    <div key={row.star} className="flex items-center gap-2 text-xs">
                      <span className="w-3 text-slate-600 font-semibold">{row.star}</span>
                      <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-[#F5B800] rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-slate-500">{row.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSubmitReview}
                className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
              >
                <h3 className="text-sm font-bold text-[#0B1120]">Write a Customer Review</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name"
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#F5B800]"
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#F5B800]"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Headline (e.g., Exceptional build quality)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#F5B800]"
                />
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with this product..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#F5B800]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0B1120] hover:bg-[#F5B800] text-white hover:text-[#0B1120] text-xs font-bold transition-colors cursor-pointer"
                >
                  Publish Review
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {product.reviews.length === 0 ? (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-10 text-center">
                  <p className="text-sm font-bold text-[#0B1120]">
                    Be the first to review {product.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Verified shoppers rate this product {product.rating.toFixed(1)} out of 5 stars.
                  </p>
                </div>
              ) : (
                product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-slate-200 p-6 space-y-2.5 bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#0B1120] text-[#F5B800] text-xs font-bold flex items-center justify-center">
                          {rev.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#0B1120]">{rev.author}</p>
                          <p className="text-[11px] text-slate-400">
                            {rev.date} ·{' '}
                            {rev.verified && (
                              <span className="text-[#10B981] font-semibold">Verified Buyer</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating
                                ? 'fill-[#F5B800] text-[#F5B800]'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-[#0B1120]">{rev.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B45309] mb-1">
                You May Also Like
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[#0B1120]">
                Related Products
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-bold text-[#0B1120] hover:text-[#B45309]">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

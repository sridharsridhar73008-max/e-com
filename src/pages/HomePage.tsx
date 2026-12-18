import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Tag,
  Copy,
  Check,
  TrendingUp,
  Clock,
  Award,
  BadgeDollarSign,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { products, categories, addToast } = useStore();
  const navigate = useNavigate();

  const [heroSearch, setHeroSearch] = useState('');
  const [dailyFilter, setDailyFilter] = useState<string>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 28 * 60 + 42);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const dailyEssentials = products
    .filter((p) => {
      if (!p.isDailyEssential) return false;
      if (dailyFilter === 'all') return true;
      if (dailyFilter === 'apparel')
        return ['mens-fashion', 'womens-fashion', 'shoes'].includes(p.categoryId);
      if (dailyFilter === 'home-work')
        return ['home-appliances', 'office-stationery', 'accessories'].includes(p.categoryId);
      return p.categoryId === dailyFilter;
    })
    .slice(0, 12);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);
  const specialOffers = products
    .filter((p) => p.isSpecialOffer || p.discountPercent >= 20)
    .slice(0, 4);

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    addToast('Promo Code Copied', `Use ${code} at checkout for instant savings.`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(heroSearch.trim())}`);
  };

  return (
    <div className="bg-[#070B14] text-slate-100">
      {/* 1. MIDNIGHT NAVY + WARM GOLD HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#070B14] via-[#0F182D] to-[#1A2B4B] border-b border-white/10">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-[#1D4ED8]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#F5B800]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-5 space-y-6 animate-fade-in-up">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-white">
                Discover Your Perfect{' '}
                <span className="text-[#F5B800]">Shopping Experience.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                Everyday daily-life essentials, groceries, kitchenware, personal care, fashion,
                and flagship electronics at your fingertips.
              </p>

              <form
                onSubmit={handleHeroSearch}
                className="flex items-center bg-white rounded-full p-1.5 shadow-2xl shadow-black/40 max-w-md"
              >
                <div className="flex items-center gap-2.5 pl-4 flex-1">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search groceries, kitchen, phones, fashion..."
                    className="w-full py-2 text-sm text-[#0B1120] placeholder:text-slate-400 bg-transparent outline-none"
                  />
                </div>
                <button
                  type="submit"
                  aria-label="Search products"
                  className="px-5 py-2.5 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] font-extrabold text-sm flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/shop"
                  className="px-7 py-3 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center gap-2 shadow-lg shadow-[#F5B800]/25 transition-all"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/offers"
                  className="px-6 py-3 rounded-full border border-white/25 hover:border-[#F5B800] bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  Special Offers
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 max-w-md border-t border-white/10">
                {[
                  { icon: Truck, label: 'Express Delivery' },
                  { icon: Award, label: 'Curated Quality' },
                  { icon: BadgeDollarSign, label: 'Best Prices' },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-start gap-1.5">
                    <div className="w-9 h-9 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/10 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-[#F5B800]" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full 16:9 Framed Hero Showcase Card — zero edge cropping */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[16/9] rounded-tl-[72px] rounded-bl-[72px] rounded-tr-3xl rounded-br-3xl overflow-hidden border-2 border-[#F5B800] shadow-2xl shadow-black/60 bg-slate-100">
                <img
                  src="/images/hero-banner.jpg"
                  alt="ShopKart flagship luxury electronics, smartphone, watch, and designer sneakers"
                  className="w-full h-full object-cover object-center"
                />
                <div className="hidden sm:flex absolute bottom-3.5 left-5 right-3.5 items-center justify-between gap-4 rounded-2xl bg-[#0B1120]/90 backdrop-blur-md border border-[#F5B800]/40 px-5 py-2.5 shadow-xl">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5B800] animate-pulse" />
                    <div>
                      <p className="text-xs font-bold text-white">Winter 2026 Flagship Drop</p>
                      <p className="text-[11px] text-slate-300">
                        Up to 25% off + code SHOPKART15
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/shop"
                    className="px-3.5 py-1.5 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold whitespace-nowrap inline-flex items-center gap-1 transition-colors"
                  >
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (ALL 8 DEPARTMENTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
              Departments
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Explore All {categories.length} Daily & Flagship Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-sm font-bold text-[#F5B800] hover:text-[#FACC15] inline-flex items-center gap-1.5 transition-colors"
          >
            View All Categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group relative rounded-2xl border border-white/10 bg-[#111C33] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 hover:border-[#F5B800]/70"
            >
              <div className="p-2.5 pb-0">
                <div className="aspect-[4/3] rounded-xl bg-slate-100 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white group-hover:text-[#F5B800] transition-colors truncate">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">{cat.accentTag}</p>
                </div>
                <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#F5B800] text-white group-hover:text-[#0B1120] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="bg-[#0B1120] border-y border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
                Curated Selection
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Featured Products
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-bold text-[#F5B800] hover:text-[#FACC15] inline-flex items-center gap-1.5 transition-colors"
            >
              Shop Full Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3B. EVERYDAY DAILY-LIFE ESSENTIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
              Everyday Living
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Daily Life Essentials
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Daily Items' },
              { id: 'personal-care', label: 'Soaps & Care' },
              { id: 'groceries-pantry', label: 'Food & Groceries' },
              { id: 'apparel', label: 'Clothes & Shoes' },
              { id: 'kitchen-dining', label: 'Kitchen & Dining' },
              { id: 'home-work', label: 'Home & Work' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setDailyFilter(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  dailyFilter === tab.id
                    ? 'bg-[#F5B800] text-[#0B1120]'
                    : 'bg-[#111C33] border border-white/10 text-slate-300 hover:border-[#F5B800]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {dailyEssentials.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. TRENDING COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Most Coveted Right Now</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Trending Collections
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-slate-400 leading-relaxed">
            Signature releases dominating wishlists this week—from bespoke Italian wool tailoring
            and sapphire chronographs to titanium smartphones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            {
              title: 'Minimalist Monochrome',
              subtitle: "Men's & Women's Tailoring",
              category: 'mens-fashion',
              image: '/images/cat-mens.svg',
              tag: 'Atelier Edit',
            },
            {
              title: 'Titanium & Acoustic Pro',
              subtitle: 'Flagship Mobiles & Hi-Fi Audio',
              category: 'electronics',
              image: '/images/cat-electronics.jpg',
              tag: 'Tech Studio',
            },
            {
              title: 'Precision & Craft',
              subtitle: 'Watches & Architectural Sneakers',
              category: 'watches',
              image: '/images/cat-watches.jpg',
              tag: 'Collector Series',
            },
          ].map((col) => (
            <Link
              key={col.title}
              to={`/shop?category=${col.category}`}
              className="group relative rounded-2xl overflow-hidden bg-[#111C33] text-white h-64 flex items-end p-6 shadow-xl border border-white/10 hover:border-[#F5B800] transition-all"
            >
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-70 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#0B1120]/65 to-transparent" />
              <div className="relative z-10 w-full flex items-end justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5B800] text-[#0B1120] text-[10px] font-extrabold uppercase tracking-wider mb-2">
                    {col.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold leading-tight">{col.title}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">{col.subtitle}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-white text-[#0B1120] group-hover:bg-[#F5B800] flex items-center justify-center transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. SPECIAL OFFERS & DISCOUNTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-[#111C33] via-[#0F182D] to-[#1A2B4B] text-white p-7 sm:p-10 lg:p-12 overflow-hidden relative mb-10 shadow-2xl border border-[#F5B800]/30">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#F5B800]/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B800]/15 border border-[#F5B800]/40 text-[#F5B800] text-xs font-bold">
                <Tag className="w-3.5 h-3.5" />
                <span>Limited-Time Seasonal Event</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Special Offers & Exclusive Discounts
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Save up to 25% on flagship markdowns, plus stack an extra sitewide promo code at
                checkout for a limited window.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <Clock className="w-4 h-4 text-[#F5B800]" />
                  Ends in:
                </span>
                <div className="flex items-center gap-1.5 font-mono text-sm font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-[#070B14]/70 border border-white/15">
                    {hours}h
                  </span>
                  <span className="text-slate-400">:</span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#070B14]/70 border border-white/15">
                    {mins}m
                  </span>
                  <span className="text-slate-400">:</span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5B800] text-[#0B1120] font-extrabold">
                    {secs}s
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                { code: 'SHOPKART15', desc: '15% off orders over $100' },
                { code: 'BLUE20', desc: '20% off orders over $250' },
              ].map((promo) => (
                <div
                  key={promo.code}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#070B14]/60 border border-white/15 px-4 py-3.5 backdrop-blur-sm"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-[#F5B800]">{promo.code}</p>
                    <p className="text-xs text-slate-300">{promo.desc}</p>
                  </div>
                  <button
                    onClick={() => handleCopyCode(promo.code)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedCode === promo.code ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {specialOffers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5B. A TO Z PRODUCT DIRECTORY INDEX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800]">
                Complete Catalog Index
              </p>
              <h2 className="font-display text-2xl font-extrabold text-white mt-1">
                Browse A to Z Products ({products.length} Items)
              </h2>
            </div>
            <Link
              to="/shop"
              className="px-5 py-2.5 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center gap-1.5 w-fit transition-colors"
            >
              View Full A–Z Catalog
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => (
              <Link
                key={letter}
                to={`/shop?letter=${letter}`}
                className="w-9 h-9 rounded-xl bg-[#0B1120] border border-white/10 hover:border-[#F5B800] hover:bg-[#F5B800] text-white hover:text-[#0B1120] text-xs font-extrabold flex items-center justify-center transition-all"
              >
                {letter}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VALUE PROPOSITION STRIP */}
      <section className="border-t border-white/10 bg-[#0B1120] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Truck,
              title: 'Free Express Shipping',
              desc: 'Complimentary insured courier delivery on orders over $150.',
            },
            {
              icon: RotateCcw,
              title: '30-Day Easy Returns',
              desc: 'Instant prepaid return labels with zero restocking fees.',
            },
            {
              icon: ShieldCheck,
              title: '2-Year Authentic Warranty',
              desc: 'Every product is verified authentic and protected for 24 months.',
            },
            {
              icon: Headphones,
              title: 'Dedicated Concierge',
              desc: 'Real specialists available Monday through Saturday for support.',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#111C33] border border-[#F5B800]/30 text-[#F5B800] flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

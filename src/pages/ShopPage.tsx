import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const ShopPage: React.FC = () => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialLetter = (searchParams.get('letter') || 'ALL').toUpperCase();

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedBrand, setSelectedBrand] = useState('ALL');
  const [query, setQuery] = useState(initialQuery);
  const [selectedLetter, setSelectedLetter] = useState(initialLetter);
  const [maxPrice, setMaxPrice] = useState(1600);
  const [minRating, setMinRating] = useState(0);
  const [discountsOnly, setDiscountsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<
    'name-asc' | 'name-desc' | 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount'
  >(initialLetter !== 'ALL' ? 'name-asc' : 'name-asc');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setQuery(searchParams.get('q') || '');
    setSelectedLetter((searchParams.get('letter') || 'ALL').toUpperCase());
  }, [searchParams]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  const handleLetterChange = (letter: string) => {
    setSelectedLetter(letter);
    const next = new URLSearchParams(searchParams);
    if (letter === 'ALL') next.delete('letter');
    else next.set('letter', letter);
    setSearchParams(next);
  };

  const allBrands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
        if (selectedBrand !== 'ALL' && p.brand !== selectedBrand) return false;
        if (selectedLetter !== 'ALL' && !p.name.toUpperCase().startsWith(selectedLetter))
          return false;
        if (p.price > maxPrice) return false;
        if (p.rating < minRating) return false;
        if (discountsOnly && p.discountPercent < 15) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'discount') return b.discountPercent - a.discountPercent;
        return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      });
  }, [products, selectedCategory, selectedBrand, selectedLetter, query, maxPrice, minRating, discountsOnly, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('ALL');
    setSelectedLetter('ALL');
    setQuery('');
    setMaxPrice(1600);
    setMinRating(0);
    setDiscountsOnly(false);
    setSortBy('name-asc');
    setSearchParams({});
  };

  return (
    <div className="bg-[#070B14] min-h-screen text-slate-100">
      <div className="bg-gradient-to-r from-[#070B14] via-[#0F182D] to-[#1A2B4B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
                ShopKart A–Z Catalog
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {selectedCategory === 'all'
                  ? 'All Products (A to Z)'
                  : categories.find((c) => c.id === selectedCategory)?.name || 'Catalog'}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                Showing {filteredProducts.length} of {products.length} verified products
                {selectedLetter !== 'ALL' ? ` starting with "${selectedLetter}"` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by keyword..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-white/15 bg-[#111C33] text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F5B800] w-56"
                />
              </div>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-white/15 bg-[#111C33] text-sm font-semibold text-white focus:outline-none focus:border-[#F5B800]"
              >
                <option value="ALL">All Brands ({allBrands.length})</option>
                {allBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3.5 py-2 rounded-xl border border-white/15 bg-[#111C33] text-sm font-semibold text-white focus:outline-none focus:border-[#F5B800]"
              >
                <option value="name-asc">Sort: A to Z</option>
                <option value="name-desc">Sort: Z to A</option>
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>

          {/* Interactive A to Z Letter Filter Bar */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => handleLetterChange('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  selectedLetter === 'ALL'
                    ? 'bg-[#F5B800] text-[#0B1120]'
                    : 'bg-[#111C33] border border-white/10 text-slate-300 hover:border-[#F5B800]'
                }`}
              >
                All A–Z
              </button>
              {ALPHABET.map((letter) => {
                const count = products.filter((p) =>
                  p.name.toUpperCase().startsWith(letter)
                ).length;
                const active = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    onClick={() => handleLetterChange(letter)}
                    title={`${count} product(s) starting with ${letter}`}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                      active
                        ? 'bg-[#F5B800] text-[#0B1120] font-extrabold scale-105'
                        : count > 0
                        ? 'bg-[#111C33] border border-white/10 text-white hover:border-[#F5B800] hover:text-[#F5B800]'
                        : 'bg-[#0B1120] border border-white/5 text-slate-600'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 space-y-6">
            <div className="rounded-2xl border border-white/10 p-5 space-y-6 bg-[#111C33] sticky top-24 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <SlidersHorizontal className="w-4 h-4 text-[#F5B800]" />
                  Filters
                </div>
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-[#F5B800] hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Category
                </h3>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryChange('all')}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-[#F5B800] text-[#0B1120] font-extrabold'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    All Departments
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? 'bg-[#F5B800] text-[#0B1120] font-extrabold'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs opacity-80">
                        {products.filter((p) => p.categoryId === cat.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  <span>Max Price</span>
                  <span className="text-[#F5B800] font-mono">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1600}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#F5B800] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>$100</span>
                  <span>$1,600</span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Minimum Rating
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[0, 4.5, 4.8].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        minRating === r
                          ? 'border-[#F5B800] bg-[#F5B800]/20 text-[#F5B800]'
                          : 'border-white/15 text-slate-300 hover:border-white/35'
                      }`}
                    >
                      {r === 0 ? (
                        'Any'
                      ) : (
                        <>
                          <Star className="w-3 h-3 fill-[#F5B800] text-[#F5B800]" />
                          {r}+
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer">
                <span className="text-sm font-semibold text-slate-200">15%+ Off Deals Only</span>
                <input
                  type="checkbox"
                  checked={discountsOnly}
                  onChange={(e) => setDiscountsOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#F5B800] rounded"
                />
              </label>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl bg-[#111C33] border border-dashed border-white/20 p-14 text-center">
                <X className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="font-display text-lg font-bold text-white">
                  No matching products
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Try widening your price range or clearing your search filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 px-5 py-2.5 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

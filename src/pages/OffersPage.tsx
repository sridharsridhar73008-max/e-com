import React, { useState } from 'react';
import { Tag, Copy, Check, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { PROMO_CODES } from '../data/mockData';

export const OffersPage: React.FC = () => {
  const { products, addToast } = useStore();
  const [copied, setCopied] = useState<string | null>(null);

  const discountedProducts = [...products]
    .filter((p) => p.discountPercent >= 15)
    .sort((a, b) => b.discountPercent - a.discountPercent);

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    addToast('Code Copied', `Apply ${code} in your shopping cart.`, 'success');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-[#070B14] min-h-screen text-slate-100">
      <div className="bg-gradient-to-br from-[#070B14] via-[#0F182D] to-[#1A2B4B] py-14 sm:py-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#F5B800]/15 blur-3xl rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B800]/15 border border-[#F5B800]/40 text-[#F5B800] text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ShopKart Savings Event</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Special Offers & Flash Deals
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Curated markdowns up to 25% off, plus stackable promo codes valid across all 8
            departments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {Object.entries(PROMO_CODES).map(([code, details]) => (
              <div
                key={code}
                className="rounded-2xl bg-[#111C33]/90 border border-white/15 p-5 flex items-center justify-between gap-4 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#F5B800] font-mono text-base font-bold">
                    <Tag className="w-4 h-4" />
                    {code}
                  </div>
                  <p className="text-sm font-bold text-white mt-1">{details.label}</p>
                  <p className="text-xs text-slate-300">
                    {details.minSpend > 0 ? `Min. spend $${details.minSpend}` : 'No minimum spend'}
                  </p>
                </div>
                <button
                  onClick={() => copyCode(code)}
                  className="px-4 py-2 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  {copied === code ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copied === code ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="font-display text-2xl font-extrabold text-white mb-8">
          Top Marked-Down Products ({discountedProducts.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {discountedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

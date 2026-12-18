import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CategoriesPage: React.FC = () => {
  const { categories, products } = useStore();

  return (
    <div className="bg-[#070B14] min-h-screen text-slate-100">
      <div className="bg-gradient-to-r from-[#070B14] via-[#0F182D] to-[#1A2B4B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>{categories.length} Signature Departments</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Browse by Category
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Every department in ShopKart is curated for design integrity, lasting materials, and
            everyday performance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="group grid grid-cols-1 sm:grid-cols-12 rounded-3xl border border-white/10 bg-[#111C33] overflow-hidden hover:border-[#F5B800] hover:shadow-2xl transition-all duration-300"
              >
                <div className="sm:col-span-5 p-3">
                  <div className="w-full h-full aspect-square sm:aspect-auto rounded-2xl bg-slate-100 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#F5B800]/15 border border-[#F5B800]/30 text-[#F5B800] text-[11px] font-bold">
                        {cat.accentTag}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">{count} Items</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-white group-hover:text-[#F5B800] transition-colors">
                      {cat.name}
                    </h2>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">{cat.description}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F5B800]">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

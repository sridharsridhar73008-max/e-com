import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CategoriesPage: React.FC = () => {
  const { categories, products } = useStore();

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-gradient-to-r from-[#070B14] via-[#0F182D] to-[#1A2B4B] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>8 Signature Departments</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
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
                className="group grid grid-cols-1 sm:grid-cols-12 rounded-3xl border border-slate-200 bg-white overflow-hidden hover:border-[#F5B800] hover:shadow-xl transition-all duration-300"
              >
                <div className="sm:col-span-5 bg-[#F8FAFC] aspect-square sm:aspect-auto overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#0B1120] text-[#F5B800] text-[11px] font-bold">
                        {cat.accentTag}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{count} Items</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B1120]">
                      {cat.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{cat.description}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1120] group-hover:text-[#B45309]">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B800] transition-transform group-hover:translate-x-1" />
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

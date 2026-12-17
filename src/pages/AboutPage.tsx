import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Globe, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#070B14] text-slate-100">
      <section className="bg-gradient-to-br from-[#070B14] via-[#0F182D] to-[#1A2B4B] py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B800]/15 border border-[#F5B800]/40 text-[#F5B800] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              About ShopKart
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Built for Discerning Shoppers Who Value{' '}
              <span className="text-[#F5B800]">Design & Trust.</span>
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Founded in San Francisco, ShopKart brings together independent design houses,
              flagship electronics engineers, and Swiss-inspired watchmakers in one unified digital
              storefront—eliminating clutter so every item earns its place.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors"
            >
              Explore the Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-3xl border-2 border-[#F5B800] overflow-hidden shadow-2xl bg-slate-100">
              <img
                src="/images/hero-banner.jpg"
                alt="ShopKart curated product design"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Award,
            title: '100% Verified Craft',
            desc: 'Every partner brand undergoes a 14-point materials and authenticity audit before listing.',
          },
          {
            icon: Globe,
            title: 'Carbon-Neutral Express',
            desc: 'Fulfillment hubs in San Francisco, New York, and London deliver in 24–72 hours.',
          },
          {
            icon: ShieldCheck,
            title: '2-Year Buyer Protection',
            desc: 'Shop with confidence backed by our 30-day open-box returns and 24-month warranty.',
          },
        ].map((card) => (
          <div key={card.title} className="rounded-3xl bg-[#111C33] border border-white/10 p-7 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0B1120] border border-[#F5B800]/30 text-[#F5B800] flex items-center justify-center">
              <card.icon className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">{card.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

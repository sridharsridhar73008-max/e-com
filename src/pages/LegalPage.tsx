import React from 'react';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <div className="bg-[#070B14] min-h-screen py-16 text-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[#111C33] border border-white/10 p-8 sm:p-10 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800]">
            ShopKart Governance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-slate-400">Effective Date: December 1, 2026</p>

          <div className="space-y-5 text-sm text-slate-300 leading-relaxed pt-4 border-t border-white/10">
            {isPrivacy ? (
              <>
                <p>
                  ShopKart Commerce Inc. respects your privacy and protects your personal information
                  using industry-standard 256-bit TLS encryption and strict access controls.
                </p>
                <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
                <p>
                  We collect account details, shipping addresses, and order preferences strictly to
                  fulfill purchases, provide real-time delivery tracking, and offer concierge support.
                </p>
                <h2 id="cookies" className="text-base font-bold text-white">
                  2. Local Storage & Cookies
                </h2>
                <p>
                  Essential browser storage keeps your shopping cart, wishlist items, and session
                  preferences synchronized seamlessly across visits.
                </p>
              </>
            ) : (
              <>
                <p>
                  By placing an order on ShopKart, you agree to our transparent pricing, 30-day
                  return guarantee, and authentic product assurance.
                </p>
                <h2 className="text-base font-bold text-white">1. Orders & Pricing</h2>
                <p>
                  All listed prices include verified promotional discounts. Express delivery is
                  complimentary on orders over $150 after discounts.
                </p>
                <h2 id="warranty" className="text-base font-bold text-white">
                  2. 2-Year Product Warranty
                </h2>
                <p>
                  Every timepiece, mobile flagship, audio device, and home appliance includes a
                  24-month manufacturer and ShopKart protection plan.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Tag,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTax,
    cartTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useStore();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput('');
  };

  return (
    <div className="bg-[#070B14] min-h-screen text-slate-100">
      <div className="bg-gradient-to-r from-[#070B14] via-[#0F182D] to-[#1A2B4B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-1">
            Review Your Bag
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Shopping Cart
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cart.length === 0 ? (
          <div className="rounded-3xl bg-[#111C33] border border-dashed border-white/20 py-20 px-6 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#0B1120] border border-[#F5B800]/30 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-[#F5B800]" />
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Your shopping cart is empty
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Browse our curated collections across fashion, electronics, watches, and more.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-6 px-7 py-3 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 bg-[#111C33] hover:border-[#F5B800]/60 transition-colors"
                >
                  <Link
                    to={`/product/${item.productId}`}
                    className="w-full sm:w-28 h-28 rounded-xl bg-slate-100 border border-white/15 overflow-hidden shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5B800]">
                          {item.brand}
                        </p>
                        <Link
                          to={`/product/${item.productId}`}
                          className="text-base font-bold text-white hover:text-[#F5B800] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-slate-400 mt-1">
                          {[item.color && `Color: ${item.color}`, item.size && `Option: ${item.size}`]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.key)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        aria-label="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="inline-flex items-center border border-white/15 rounded-xl bg-[#0B1120]">
                        <button
                          onClick={() => updateCartQty(item.key, item.quantity - 1)}
                          className="p-2 text-slate-300 hover:text-[#F5B800] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3.5 text-sm font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.key, item.quantity + 1)}
                          className="p-2 text-slate-300 hover:text-[#F5B800] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-base font-extrabold text-white">
                          ${(item.price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-[11px] text-slate-400">${item.price} each</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/10 bg-[#111C33] p-6 space-y-5 sticky top-24 shadow-2xl">
                <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>

                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Promo Code (Try <span className="font-mono font-bold text-[#F5B800]">SHOPKART15</span>)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter code"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white uppercase focus:outline-none focus:border-[#F5B800]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#F5B800] text-white hover:text-[#0B1120] text-xs font-bold transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromo && (
                    <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-xs text-[#10B981] font-bold">
                      <span>Code {appliedPromo} active</span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {promoMsg && !promoMsg.ok && (
                    <p className="text-xs text-rose-400">{promoMsg.text}</p>
                  )}
                </form>

                <div className="space-y-2.5 pt-3 border-t border-white/10 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal</span>
                    <span className="font-bold text-white">
                      ${cartSubtotal.toFixed(2)}
                    </span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-[#10B981] font-semibold">
                      <span>Promo Discount</span>
                      <span>-${cartDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-300">
                    <span>Express Shipping</span>
                    <span className="font-bold text-[#10B981]">
                      {cartShipping === 0 ? 'FREE' : `$${cartShipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Estimated Tax (8%)</span>
                    <span className="font-bold text-white">${cartTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-white/10 text-base font-extrabold text-white">
                    <span>Total</span>
                    <span className="text-[#F5B800]">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#F5B800]/25 transition-all cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  <span>Encrypted & Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

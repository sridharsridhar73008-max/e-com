import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartCount,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 150;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-md bg-[#0B1120] text-white h-full shadow-2xl border-l border-white/10 flex flex-col animate-slide-in-right">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F5B800]" />
            <h2 className="font-display text-lg font-bold">
              Your Bag <span className="text-sm font-normal text-slate-400">({cartCount})</span>
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 bg-[#111C33] border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200 mb-2">
            <Truck className={`w-4 h-4 shrink-0 ${remaining === 0 ? 'text-[#10B981]' : 'text-[#F5B800]'}`} />
            {remaining > 0 ? (
              <span>
                Add <strong className="text-[#F5B800]">${remaining.toFixed(0)}</strong> more for complimentary express delivery
              </span>
            ) : (
              <span className="text-[#10B981] font-bold">
                Unlocked: Complimentary Express Delivery!
              </span>
            )}
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                remaining === 0 ? 'bg-[#10B981]' : 'bg-[#F5B800]'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-white/10">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#111C33] border border-white/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-[#F5B800]" />
              </div>
              <h3 className="font-display text-base font-bold text-white">Your bag is empty</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-xs">
                Discover curated fashion, flagship tech, watches, and essentials crafted for modern living.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/shop');
                }}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="py-4 flex gap-4">
                <Link
                  to={`/product/${item.productId}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-20 h-20 rounded-xl bg-slate-100 border border-white/15 overflow-hidden shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5B800]">
                        {item.brand}
                      </p>
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm font-bold text-white hover:text-[#F5B800] line-clamp-1"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      className="text-slate-400 hover:text-rose-400 transition-colors p-1 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 mt-0.5">
                    {[item.color, item.size].filter(Boolean).join(' · ')}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-white/15 rounded-lg bg-[#111C33]">
                      <button
                        onClick={() => updateCartQty(item.key, item.quantity - 1)}
                        className="p-1.5 text-slate-300 hover:text-[#F5B800] transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.key, item.quantity + 1)}
                        className="p-1.5 text-slate-300 hover:text-[#F5B800] transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-extrabold text-white">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#111C33] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300 font-medium">Subtotal</span>
              <span className="text-lg font-extrabold text-white">
                ${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Promo codes, shipping, and taxes calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="py-3 px-4 rounded-xl border border-white/20 bg-white/5 hover:border-[#F5B800] text-white text-sm font-bold text-center transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="py-3 px-4 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-md shadow-[#F5B800]/25 transition-colors"
              >
                Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  Lock,
  CheckCircle2,
  ArrowRight,
  PackageCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, PaymentMethod } from '../types';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTax,
    cartTotal,
    currentUser,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [street, setStreet] = useState('450 Mission St, Apt 14B');
  const [city, setCity] = useState('San Francisco');
  const [state, setState] = useState('CA');
  const [postalCode, setPostalCode] = useState('94105');
  const [country, setCountry] = useState('United States');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvc, setCardCvc] = useState('842');
  const [upiId, setUpiId] = useState('alex@okaxis');

  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = await placeOrder({
      address: {
        fullName,
        email,
        phone,
        street,
        city,
        state,
        postalCode,
        country,
      },
      paymentMethod,
    });
    setPlacedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placedOrder) {
    return (
      <div className="bg-[#070B14] min-h-screen py-16 px-4 text-slate-100">
        <div className="max-w-2xl mx-auto rounded-3xl bg-[#111C33] border border-white/10 p-8 sm:p-10 shadow-2xl text-center space-y-6 animate-fade-in-up">
          <div className="w-16 h-16 rounded-2xl bg-[#10B981] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#10B981]/25">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
              Order Confirmed
            </p>
            <h1 className="font-display text-3xl font-extrabold text-white mt-1">
              Thank you, {placedOrder.customerName}!
            </h1>
            <p className="text-sm text-slate-300 mt-2">
              Your order <span className="font-mono font-bold text-[#F5B800]">{placedOrder.id}</span>{' '}
              has been placed and is being prepared for express dispatch.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0B1120] border border-white/10 p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Tracking Number</span>
              <span className="font-mono font-bold text-[#F5B800]">
                {placedOrder.trackingNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Estimated Delivery</span>
              <span className="font-bold text-white">{placedOrder.estimatedDelivery}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Delivery To</span>
              <span className="font-bold text-white text-right">
                {placedOrder.address.street}, {placedOrder.address.city}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10 font-extrabold text-white">
              <span>Total Paid</span>
              <span className="text-[#F5B800]">${placedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to={`/account?tab=tracking&order=${placedOrder.id}`}
              className="px-6 py-3 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <PackageCheck className="w-4 h-4" />
              Track Order Live
            </Link>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-xl border border-white/20 bg-white/5 hover:border-[#F5B800] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center text-white">
        <h1 className="font-display text-2xl font-bold">Your checkout bag is empty</h1>
        <p className="text-sm text-slate-400 mt-2">
          Add products to your bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-[#F5B800] text-[#0B1120] text-sm font-extrabold"
        >
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#070B14] min-h-screen py-10 sm:py-14 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-1">
            Secure Checkout
          </p>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">
                1. Customer Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@shopkart.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (415) 890-4421"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">
                2. Delivery Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    State / Province
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-lg font-bold text-white">
                3. Payment Options
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'card' as const, label: 'Card', icon: CreditCard },
                  { id: 'upi' as const, label: 'UPI / Wallet', icon: Smartphone },
                  { id: 'netbanking' as const, label: 'Net Banking', icon: Building2 },
                  { id: 'cod' as const, label: 'Cash on Delivery', icon: Banknote },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      paymentMethod === opt.id
                        ? 'border-[#F5B800] bg-[#F5B800]/15 text-white'
                        : 'border-white/15 bg-[#0B1120] hover:border-white/35 text-slate-300'
                    }`}
                  >
                    <opt.icon className="w-5 h-5 mb-2 text-[#F5B800]" />
                    <p className="text-xs font-bold">{opt.label}</p>
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white font-mono focus:outline-none focus:border-[#F5B800]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      required
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white font-mono focus:outline-none focus:border-[#F5B800]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">CVC</label>
                    <input
                      type="text"
                      required
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white font-mono focus:outline-none focus:border-[#F5B800]"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    UPI ID / Wallet Handle
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@upi"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Select Bank
                  </label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]">
                    <option>Chase Premier Banking</option>
                    <option>Bank of America</option>
                    <option>HDFC Bank</option>
                    <option>ICICI NetBanking</option>
                    <option>Citibank Global</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <p className="text-xs text-slate-300 bg-[#0B1120] rounded-xl p-3.5 border border-white/10">
                  Pay securely via cash, tap-to-pay, or QR code when our courier delivers to your
                  doorstep.
                </p>
              )}
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-7 space-y-5 sticky top-24 shadow-2xl">
              <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>

              <div className="divide-y divide-white/10 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="py-3 flex items-center gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover bg-slate-100 border border-white/15 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        Qty {item.quantity} {item.size ? `· ${item.size}` : ''}
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-white">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/10 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">${cartSubtotal.toFixed(2)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-[#10B981] font-semibold">
                    <span>Promo Savings</span>
                    <span>-${cartDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-300">
                  <span>Express Delivery</span>
                  <span className="font-bold text-[#10B981]">
                    {cartShipping === 0 ? 'FREE' : `$${cartShipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Tax (8%)</span>
                  <span className="font-bold text-white">${cartTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/10 text-lg font-extrabold text-white">
                  <span>Order Total</span>
                  <span className="text-[#F5B800]">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#F5B800]/25 transition-all cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                Place Order · ${cartTotal.toFixed(2)}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

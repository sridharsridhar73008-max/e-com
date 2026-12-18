import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  User,
  Package,
  Truck,
  Heart,
  LogOut,
  CheckCircle2,
  KeyRound,
  Search,
  ShoppingBag,
  Trash2,
  ArrowRight,
  LayoutDashboard,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

const TRACKING_STEPS: OrderStatus[] = [
  'Order Placed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const AccountPage: React.FC = () => {
  const {
    backendMode,
    currentUser,
    login,
    signup,
    sendPasswordReset,
    logout,
    orders,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    addToast,
  } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = (searchParams.get('tab') as 'profile' | 'orders' | 'tracking' | 'wishlist') || 'orders';
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'tracking' | 'wishlist'>(initialTab);
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('login');

  const [email, setEmail] = useState('alex@shopkart.com');
  const [password, setPassword] = useState('••••••••');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [resetStep, setResetStep] = useState<1 | 2 | 3>(1);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [trackOrderId, setTrackOrderId] = useState(
    searchParams.get('order') || orders[0]?.id || 'SK-2026-8491'
  );

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'profile' || tab === 'orders' || tab === 'tracking' || tab === 'wishlist') {
      setActiveTab(tab);
    }
    const orderParam = searchParams.get('order');
    if (orderParam) setTrackOrderId(orderParam);
  }, [searchParams]);

  const switchTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signup(fullName, email, phone || '+1 (555) 123-4567', password);
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (backendMode === 'supabase') {
      const res = await sendPasswordReset(email);
      if (res.ok) setAuthMode('login');
      return;
    }
    if (resetStep === 1) {
      addToast('Reset Code Sent', `Verification code sent to ${email}`, 'info');
      setResetStep(2);
    } else if (resetStep === 2) {
      setResetStep(3);
    } else {
      addToast('Password Updated', 'You can now sign in with your new password.', 'success');
      setAuthMode('login');
      setResetStep(1);
    }
  };

  const userOrders = currentUser
    ? orders.filter(
        (o) =>
          o.userId === currentUser.id ||
          o.customerEmail.toLowerCase() === currentUser.email.toLowerCase() ||
          currentUser.role === 'admin'
      )
    : [];

  const trackedOrder = orders.find(
    (o) => o.id.toLowerCase() === trackOrderId.trim().toLowerCase()
  );

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  if (!currentUser) {
    return (
      <div className="bg-[#070B14] min-h-screen py-14 px-4 text-slate-100">
        <div className="max-w-md mx-auto rounded-3xl bg-[#111C33] border border-white/10 shadow-2xl p-7 sm:p-9 space-y-6">
          <div className="text-center space-y-1.5">
            <div className="w-12 h-12 rounded-2xl bg-[#0B1120] border border-[#F5B800]/40 text-[#F5B800] flex items-center justify-center mx-auto mb-3">
              {authMode === 'forgot' ? <KeyRound className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>
            <h1 className="font-display text-2xl font-extrabold text-white">
              {authMode === 'login' && 'Welcome Back to ShopKart'}
              {authMode === 'signup' && 'Create Your Account'}
              {authMode === 'forgot' && 'Reset Your Password'}
            </h1>
            <p className="text-xs text-slate-400">
              {authMode === 'login' && 'Access orders, live tracking, and your saved wishlist.'}
              {authMode === 'signup' && 'Join ShopKart for express checkout and exclusive drops.'}
              {authMode === 'forgot' && 'Recover access to your ShopKart account in seconds.'}
            </p>
          </div>

          {authMode !== 'forgot' && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#0B1120] border border-white/10">
              <button
                onClick={() => setAuthMode('login')}
                className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-[#F5B800] text-[#0B1120] font-extrabold shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setAuthMode('signup')}
                className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-[#F5B800] text-[#0B1120] font-extrabold shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          {authMode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">Password</label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-xs font-semibold text-[#F5B800] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors cursor-pointer"
              >
                Sign In
              </button>

              {backendMode === 'local' && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <p className="text-[11px] text-center text-slate-400">Quick Demo Access</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => login('alex@shopkart.com', '', 'customer')}
                      className="py-2 px-3 rounded-xl border border-white/15 bg-[#0B1120] hover:border-[#F5B800] text-xs font-bold text-white cursor-pointer"
                    >
                      Demo Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => login('admin@shopkart.com', '', 'admin')}
                      className="py-2 px-3 rounded-xl border border-[#F5B800]/40 bg-[#F5B800]/10 hover:bg-[#F5B800]/20 text-xs font-bold text-[#F5B800] cursor-pointer"
                    >
                      Demo Admin
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {authMode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jordan Taylor"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (415) 555-0192"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Create Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors cursor-pointer"
              >
                Create Account
              </button>
            </form>
          )}

          {authMode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {resetStep === 1 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Account Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              )}
              {resetStep === 2 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Enter 6-Digit Code (any digits)
                  </label>
                  <input
                    type="text"
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="482910"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white font-mono focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              )}
              {resetStep === 3 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold transition-colors cursor-pointer"
              >
                {resetStep === 1 && 'Send Verification Code'}
                {resetStep === 2 && 'Verify Code'}
                {resetStep === 3 && 'Update Password'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setResetStep(1);
                }}
                className="w-full text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
              >
                Back to Sign In
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#070B14] min-h-screen py-10 sm:py-12 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#111C33] via-[#0F182D] to-[#1A2B4B] text-white p-6 sm:p-8 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xl border border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F5B800] text-[#0B1120] font-display text-2xl font-extrabold flex items-center justify-center">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-bold">{currentUser.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#F5B800] text-[11px] font-bold uppercase">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-sm text-slate-300">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/admin"
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 hover:border-[#F5B800] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#F5B800]" />
              Admin Dashboard
            </Link>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 hover:border-rose-400 text-xs font-bold text-rose-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'orders' as const, label: `My Orders (${userOrders.length})`, icon: Package },
            { id: 'tracking' as const, label: 'Order Tracking', icon: Truck },
            { id: 'wishlist' as const, label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
            { id: 'profile' as const, label: 'Profile Settings', icon: User },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#F5B800] text-[#0B1120] font-extrabold shadow-sm'
                  : 'bg-[#111C33] border border-white/10 text-slate-200 hover:border-[#F5B800]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {userOrders.length === 0 ? (
              <div className="rounded-3xl bg-[#111C33] border border-white/10 p-12 text-center">
                <Package className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <p className="font-bold text-white">No orders yet</p>
                <Link
                  to="/shop"
                  className="inline-block mt-4 px-5 py-2.5 rounded-full bg-[#F5B800] text-[#0B1120] text-xs font-extrabold"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              userOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl bg-[#111C33] border border-white/10 p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div className="flex flex-wrap items-center gap-5 text-sm">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Order ID
                        </p>
                        <p className="font-mono font-bold text-[#F5B800]">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Placed On
                        </p>
                        <p className="font-semibold text-white">{order.createdAt}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Total
                        </p>
                        <p className="font-extrabold text-white">${order.total.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-[#10B981]/15 text-[#10B981]'
                            : order.status === 'Cancelled'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-[#F5B800]/20 text-[#F5B800]'
                        }`}
                      >
                        {order.status}
                      </span>
                      <button
                        onClick={() => {
                          setTrackOrderId(order.id);
                          switchTab('tracking');
                        }}
                        className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-[#F5B800] text-white hover:text-[#0B1120] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        Track Package
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-xl object-cover bg-slate-100 border border-white/15"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">{item.name}</p>
                          <p className="text-xs text-slate-400">
                            Qty {item.quantity} · ${item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Live Shipment Tracking
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Enter any Order ID (e.g. SK-2026-8491) to inspect real-time fulfillment milestones.
                </p>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={trackOrderId}
                  onChange={(e) => setTrackOrderId(e.target.value)}
                  placeholder="SK-2026-XXXX"
                  className="pl-9 pr-4 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white font-mono focus:outline-none focus:border-[#F5B800]"
                />
              </div>
            </div>

            {trackedOrder ? (
              <div className="space-y-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl bg-[#0B1120] border border-white/10 p-5 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">Order Reference</p>
                    <p className="font-mono font-bold text-white">{trackedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Courier Tracking</p>
                    <p className="font-mono font-bold text-[#F5B800] truncate">
                      {trackedOrder.trackingNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Estimated Delivery</p>
                    <p className="font-bold text-white">{trackedOrder.estimatedDelivery}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Current Milestone</p>
                    <p className="font-bold text-[#10B981]">{trackedOrder.status}</p>
                  </div>
                </div>

                {trackedOrder.status === 'Cancelled' ? (
                  <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-5 text-sm text-rose-300 font-semibold">
                    This order was cancelled. Any captured funds are automatically refunded within 3
                    business days.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                    {TRACKING_STEPS.map((step, index) => {
                      const currentIndex = TRACKING_STEPS.indexOf(trackedOrder.status);
                      const completed = index <= currentIndex;
                      const isCurrent = index === currentIndex;
                      return (
                        <div
                          key={step}
                          className={`rounded-2xl p-4 border transition-all ${
                            completed
                              ? 'border-[#10B981]/50 bg-[#10B981]/10'
                              : 'border-white/10 bg-[#0B1120] opacity-55'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                completed
                                  ? 'bg-[#10B981] text-white'
                                  : 'bg-white/10 text-slate-400'
                              }`}
                            >
                              {completed ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                            </span>
                            {isCurrent && (
                              <span className="text-[10px] font-bold uppercase text-[#F5B800]">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-bold text-white">{step}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="text-xs text-slate-400">
                  Shipping destination:{' '}
                  <strong className="text-white">
                    {trackedOrder.address.street}, {trackedOrder.address.city},{' '}
                    {trackedOrder.address.state} {trackedOrder.address.postalCode}
                  </strong>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-sm text-slate-400">
                No order found matching <span className="font-mono font-bold text-white">{trackOrderId}</span>.
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="rounded-3xl bg-[#111C33] border border-white/10 p-12 text-center">
                <Heart className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <p className="font-bold text-white">Your wishlist is empty</p>
                <Link
                  to="/shop"
                  className="inline-block mt-4 px-5 py-2.5 rounded-full bg-[#F5B800] text-[#0B1120] text-xs font-extrabold"
                >
                  Discover Products
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {wishlistProducts.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#111C33] border border-white/10 overflow-hidden flex flex-col justify-between"
                  >
                    <Link to={`/product/${item.id}`} className="p-2.5 pb-0 block">
                      <div className="aspect-square rounded-xl bg-slate-100 overflow-hidden">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#F5B800]">{item.brand}</p>
                        <Link
                          to={`/product/${item.id}`}
                          className="text-sm font-bold text-white line-clamp-1 hover:text-[#F5B800]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm font-extrabold text-white mt-1">${item.price}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => addToCart(item)}
                          className="flex-1 py-2 px-3 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(item.id)}
                          aria-label="Remove from wishlist"
                          className="p-2 rounded-xl border border-white/15 bg-[#0B1120] text-slate-300 hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 p-6 sm:p-8 max-w-2xl space-y-5">
            <h2 className="font-display text-xl font-bold text-white">Account Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-[#0B1120] border border-white/10">
                <p className="text-xs text-slate-400">Full Name</p>
                <p className="font-bold text-white mt-0.5">{currentUser.name}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0B1120] border border-white/10">
                <p className="text-xs text-slate-400">Email</p>
                <p className="font-bold text-white mt-0.5">{currentUser.email}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0B1120] border border-white/10">
                <p className="text-xs text-slate-400">Phone</p>
                <p className="font-bold text-white mt-0.5">{currentUser.phone}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0B1120] border border-white/10">
                <p className="text-xs text-slate-400">Member Since</p>
                <p className="font-bold text-white mt-0.5">{currentUser.joinedAt}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

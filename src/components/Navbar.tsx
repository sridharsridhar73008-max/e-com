import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Package,
  LogOut,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const {
    products,
    categories,
    wishlist,
    cartCount,
    setIsCartOpen,
    currentUser,
    logout,
  } = useStore();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-semibold transition-colors whitespace-nowrap ${
      isActive
        ? 'text-white after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#F5B800] after:rounded-full'
        : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1120]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-[#0B1120]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        {/* Left: Mobile Trigger + Gold-Accented Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 rounded-xl text-slate-200 hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#F5B800] group-hover:bg-[#FACC15] transition-colors flex items-center justify-center shadow-md shadow-[#F5B800]/20">
              <ShoppingBag className="w-4.5 h-4.5 text-[#0B1120] stroke-[2.4]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Shop<span className="text-[#F5B800]">Kart</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-slate-400 hidden sm:block">
                Curated Commerce
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>

          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowCatMenu(true)}
            onMouseLeave={() => setShowCatMenu(false)}
          >
            <Link
              to="/categories"
              className="flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white py-2"
            >
              Categories
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showCatMenu ? 'rotate-180 text-[#F5B800]' : ''
                }`}
              />
            </Link>

            {showCatMenu && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[560px] z-50">
                <div className="rounded-2xl bg-[#111C33] border border-white/15 shadow-2xl p-5 grid grid-cols-2 gap-2.5 animate-fade-in-up">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      onClick={() => setShowCatMenu(false)}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors group"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-11 h-11 rounded-lg object-cover bg-white border border-white/20"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white group-hover:text-[#F5B800] transition-colors truncate">
                          {cat.name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">{cat.accentTag}</p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    to="/categories"
                    onClick={() => setShowCatMenu(false)}
                    className="col-span-2 mt-1 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#F5B800] hover:text-white px-2 transition-colors"
                  >
                    <span>Explore all {categories.length} departments</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/offers" className={navLinkClass}>
            Offers
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right: Search + Wishlist + Cart + Login/Shop CTA */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 lg:flex-initial justify-end">
          {/* Desktop Search */}
          <div ref={searchRef} className="relative hidden md:block w-full max-w-[210px] xl:max-w-[240px]">
            <form onSubmit={handleSearchSubmit}>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search products..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-[#0B1120] border border-white/15 focus:border-[#F5B800] rounded-full outline-none transition-all placeholder:text-slate-400"
              />
            </form>

            {searchFocused && searchQuery.trim() && (
              <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl bg-[#111C33] border border-white/15 shadow-2xl overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-white/10">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center gap-3 p-3 hover:bg-white/10 transition-colors"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-11 h-11 rounded-lg object-cover bg-slate-100"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-white truncate">{item.name}</p>
                          <p className="text-[11px] text-slate-400">{item.categoryName}</p>
                        </div>
                        <span className="text-xs font-extrabold text-[#0B1120] bg-[#F5B800] px-2 py-0.5 rounded-md">
                          ${item.price}
                        </span>
                      </Link>
                    ))}
                    <button
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-xs font-bold text-[#0B1120] bg-[#F5B800] hover:bg-[#FACC15] transition-colors cursor-pointer"
                    >
                      View all results for "{searchQuery}"
                    </button>
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No matching products found.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Icon */}
          <Link
            to="/account?tab=wishlist"
            className="relative p-2.5 rounded-full text-slate-200 hover:text-[#F5B800] hover:bg-white/10 transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-white text-[#0B1120] text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Icon */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-full text-slate-200 hover:text-[#F5B800] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Shopping cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F5B800] text-[#0B1120] text-[10px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Login / Profile Pill */}
          <div ref={userMenuRef} className="relative">
            <button
              onClick={() => setShowUserMenu((v) => !v)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 hover:border-[#F5B800] bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer text-xs font-bold"
              aria-label="User profile"
            >
              <User className="w-3.5 h-3.5 text-[#F5B800]" />
              <span className="hidden sm:inline max-w-[80px] truncate">
                {currentUser ? currentUser.name.split(' ')[0] : 'Login'}
              </span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-[#111C33] border border-white/15 shadow-2xl p-2 z-50 animate-fade-in-up text-white">
                {currentUser ? (
                  <>
                    <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                      <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
                      <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                    </div>
                    <Link
                      to="/account"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-white/10 hover:text-[#F5B800]"
                    >
                      <User className="w-4 h-4 text-[#F5B800]" />
                      My Account
                    </Link>
                    <Link
                      to="/account?tab=orders"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-white/10 hover:text-[#F5B800]"
                    >
                      <Package className="w-4 h-4 text-[#F5B800]" />
                      Orders & Tracking
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-white/10 hover:text-[#F5B800]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#F5B800]" />
                      Admin Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-rose-400 hover:bg-rose-500/10 mt-1 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="p-2 space-y-2">
                    <Link
                      to="/account"
                      onClick={() => setShowUserMenu(false)}
                      className="block w-full text-center py-2 px-4 rounded-xl bg-[#F5B800] hover:bg-[#E0A800] text-[#0B1120] text-sm font-extrabold transition-colors"
                    >
                      Sign In / Sign Up
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold text-slate-200 hover:bg-white/10"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-[#F5B800]" />
                      Admin Dashboard
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Primary Gold Pill CTA matching reference */}
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold shadow-md shadow-[#F5B800]/20 transition-all"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B1120] px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brands..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/10 text-white border border-white/15 rounded-xl outline-none focus:border-[#F5B800]"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop All' },
              { to: '/categories', label: 'Categories' },
              { to: '/offers', label: 'Special Offers' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
              { to: '/account', label: 'My Account' },
              { to: '/admin', label: 'Admin Dashboard' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-[#F5B800] text-sm font-semibold text-white hover:text-[#0B1120] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

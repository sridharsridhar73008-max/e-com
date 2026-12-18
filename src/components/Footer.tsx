import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { addToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addToast('Subscribed to ShopKart', 'Welcome perks and early access drops sent to your inbox.', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F5B800] flex items-center justify-center shadow-sm">
                <ShoppingBag className="w-4.5 h-4.5 text-[#0B1120] stroke-[2.4]" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                Shop<span className="text-[#F5B800]">Kart</span>
              </span>
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
              ShopKart curates architectural fashion, flagship consumer technology, precision
              horology, and modern home essentials — engineered for effortless everyday luxury.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/15 hover:border-[#F5B800] hover:bg-[#F5B800] text-slate-300 hover:text-[#0B1120] flex items-center justify-center transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center lg:items-end">
            <div className="w-full max-w-md">
              <h3 className="text-sm font-bold text-white mb-1">
                Join the ShopKart Private Dispatch
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Receive 10% off your first order plus early access to limited flagship releases.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F5B800]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  Join
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/10">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              About ShopKart
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300/90">
              <li>
                <Link to="/about" className="hover:text-[#F5B800] transition-colors">
                  Our Story & Craft
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#F5B800] transition-colors">
                  All Collections
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-[#F5B800] transition-colors">
                  Seasonal Offers
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#F5B800] transition-colors">
                  All Departments
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#F5B800] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300/90">
              <li>
                <Link to="/account?tab=tracking" className="hover:text-[#F5B800] transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F5B800] transition-colors">
                  Help & Concierge
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-[#F5B800] transition-colors">
                  Returns & 30-Day Exchanges
                </Link>
              </li>
              <li>
                <Link to="/account?tab=wishlist" className="hover:text-[#F5B800] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#F5B800] transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Legal & Policies
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300/90">
              <li>
                <Link to="/privacy" className="hover:text-[#F5B800] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#F5B800] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy#cookies" className="hover:text-[#F5B800] transition-colors">
                  Cookie Preferences
                </Link>
              </li>
              <li>
                <Link to="/terms#warranty" className="hover:text-[#F5B800] transition-colors">
                  2-Year Product Warranty
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5" />
                <span>540 Howard Street, Suite 400, San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5B800] shrink-0" />
                <a href="mailto:support@shopkart.com" className="hover:text-white transition-colors">
                  support@shopkart.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5B800] shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="text-xs text-slate-400 pt-1">Mon – Sat · 8:00 AM – 9:00 PM PST</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ShopKart Commerce Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>256-Bit SSL Encrypted Checkout · Verified Authentic</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

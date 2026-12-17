import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { addToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order & Shipping Inquiry');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Message Sent', 'Our concierge team will reply within 2 business hours.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#070B14] min-h-screen text-slate-100">
      <div className="bg-gradient-to-r from-[#070B14] via-[#0F182D] to-[#1A2B4B] border-b border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800] mb-2">
            Concierge Support
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Get in Touch with ShopKart
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Questions about sizing, bulk orders, warranty claims, or delivery tracking? Reach our
            support specialists anytime.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: Mail,
                title: 'Email Concierge',
                detail: 'support@shopkart.com',
                sub: 'Average response: under 2 hours',
              },
              {
                icon: Phone,
                title: 'Direct Hotline',
                detail: '+1 (800) 555-0199',
                sub: 'Mon – Sat, 8:00 AM – 9:00 PM PST',
              },
              {
                icon: MapPin,
                title: 'Flagship Studio',
                detail: '540 Howard St, Suite 400',
                sub: 'San Francisco, CA 94105',
              },
              {
                icon: Clock,
                title: 'Order Dispatch Hours',
                detail: 'Same-Day Express Cutoff: 4:00 PM',
                sub: 'Insured courier tracking included',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#111C33] border border-white/10 p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B1120] border border-[#F5B800]/30 text-[#F5B800] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {item.title}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">{item.detail}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/10 p-7 sm:p-8 bg-[#111C33] space-y-5 shadow-xl"
          >
            <h2 className="font-display text-xl font-bold text-white">Send Us a Message</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F5B800]"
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
                  placeholder="alex@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F5B800]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Topic</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
              >
                <option>Order & Shipping Inquiry</option>
                <option>Returns & Exchanges</option>
                <option>Product Specifications</option>
                <option>Corporate & Gifting</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Message</label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can our concierge team assist you today?"
                className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F5B800]"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

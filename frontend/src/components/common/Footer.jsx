import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ArrowRight,
  ArrowUp
} from "lucide-react";
import { footerData, navigationItems } from "../../data/homeData";
import { Link } from "react-router-dom";

export default function Footer() {
  const { information, policies } = footerData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 py-8 lg:py-10 border-t border-slate-900">
      <div className="container-custom">
        {/* Compact Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-8 mb-8">

          {/* Col 1: Brand & Newsletter & Developer Badge (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/Images/logo new.png"
                alt="WOMENS Logo"
                className="h-10 sm:h-12 w-auto object-contain filter brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-slate-400 max-w-sm text-xs leading-relaxed font-medium">
              Experience the fusion of tradition and modern elegance. Handcrafted collections for the contemporary soul.
            </p>

            {/* Compact Newsletter */}
            <div className="pt-1">
              <h4 className="text-white font-black text-[10px] uppercase tracking-[0.2em] mb-2">Subscribe to newsletter</h4>
              <div className="relative max-w-xs">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-4 text-xs text-white focus:outline-none focus:border-primary-gold transition-colors font-semibold"
                />
                <button
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 bg-primary-gold hover:bg-primary-gold-dark text-slate-950 px-3 rounded-lg transition-all active:scale-95"
                >
                  <ArrowRight size={14} strokeWidth={3} />
                </button>
              </div>
            </div>

            {/* Social Icons & Developer Prakash Card */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="flex gap-2">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    aria-label="Social Link"
                    className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-gold hover:text-slate-950 hover:border-primary-gold transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>

              {/* Compact Developer Prakash Card */}
              <div className="inline-flex items-center gap-2.5 p-1.5 pr-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-primary-gold/40 transition-all group">
                <img
                  src="/Images/MAN.png"
                  alt="Mr. Prakash"
                  className="w-7 h-7 rounded-full object-cover border border-primary-gold/60 bg-slate-800"
                />
                <div className="leading-tight">
                  <p className="text-white text-[11px] font-black uppercase tracking-wider">Mr. Prakash</p>
                  <p className="text-primary-gold text-[9px] font-bold uppercase tracking-wider">Develop and Design</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Shop Categories (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-black mb-3 uppercase tracking-[0.25em] text-[10px]">Shop</h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs font-bold uppercase tracking-wider">
              {navigationItems.map((item) => (
                <li key={item}>
                  <Link
                    to={`/category/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-primary-gold transition-colors flex items-center group"
                  >
                    <ChevronRight size={12} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all mr-1 text-primary-gold" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Information & Policies (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-black mb-3 uppercase tracking-[0.25em] text-[10px]">Information</h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs font-bold uppercase tracking-wider">
              {information.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-gold transition-colors flex items-center group">
                    <ChevronRight size={12} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all mr-1 text-primary-gold" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
              {policies.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-gold transition-colors flex items-center group">
                    <ChevronRight size={12} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all mr-1 text-primary-gold" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-black mb-3 uppercase tracking-[0.25em] text-[10px]">Contact Us</h4>
            <ul className="space-y-2 text-xs font-bold">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-primary-gold flex-shrink-0 mt-0.5" />
                <span className="leading-tight text-slate-400">123 Fashion St, Jaipur, IN</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-primary-gold flex-shrink-0" />
                <span className="text-slate-400">+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-primary-gold flex-shrink-0" />
                <span className="text-slate-400">hello@tara.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Compact Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} TARA Fashion. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-500 text-[9px] mr-1 hidden sm:inline uppercase font-bold tracking-wider">Accepted Payments:</span>
              
              {/* UPI Logo */}
              <div title="UPI" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-black tracking-tighter shadow-sm">
                <span className="text-white">U</span><span className="text-emerald-400">P</span><span className="text-amber-400">I</span>
              </div>

              {/* GPay Logo */}
              <div title="Google Pay" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-extrabold tracking-tight shadow-sm">
                <span className="text-blue-400">G</span><span className="text-red-400">P</span><span className="text-yellow-400">a</span><span className="text-emerald-400">y</span>
              </div>

              {/* PhonePe Logo */}
              <div title="PhonePe" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-purple-950/80 border border-purple-800/60 text-[10px] font-black text-purple-300 shadow-sm">
                पे
              </div>

              {/* RuPay Logo */}
              <div title="RuPay" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-black italic tracking-tighter text-cyan-400 shadow-sm">
                RuPay
              </div>

              {/* VISA SVG Logo */}
              <div title="VISA" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 shadow-sm">
                <svg className="h-3 w-auto text-white fill-current" viewBox="0 0 36 12">
                  <path d="M13.5 0.5L8.9 11.5H6.1L3.7 2.4C3.5 1.7 3.3 1.5 2.7 1.2C1.8 0.7 0.8 0.3 0 0.1L0.1 0.5H5C5.7 0.5 6.2 1 6.3 1.7L7.6 8.5L10.6 0.5H13.5ZM25.2 7.8C25.2 4.8 21.1 4.7 21.1 3.4C21.1 3 21.5 2.5 22.5 2.4C23 2.3 24.3 2.3 25.7 2.9L26.2 0.7C25.4 0.4 24.4 0.2 23.2 0.2C20.3 0.2 18.2 1.8 18.2 4C18.2 5.6 19.7 6.5 20.8 7.1C21.9 7.6 22.3 8 22.3 8.5C22.3 9.2 21.4 9.6 20.5 9.6C19 9.6 17.8 9.1 17.1 8.8L16.6 11.1C17.4 11.5 18.9 11.8 20.4 11.8C23.6 11.8 25.7 10.2 25.7 7.8M32.8 11.5H35.4L33.1 0.5H30.8C30.2 0.5 29.7 0.8 29.5 1.4L25.2 11.5H28.1L28.7 9.9H32.2L32.8 11.5ZM29.5 7.6L30.9 3.6L31.7 7.6H29.5ZM17.4 0.5L15.1 11.5H12.4L14.7 0.5H17.4Z"/>
                </svg>
              </div>

              {/* MasterCard SVG Logo */}
              <div title="MasterCard" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 shadow-sm">
                <svg className="h-3.5 w-auto" viewBox="0 0 36 22" fill="none">
                  <circle cx="13" cy="11" r="10" fill="#EB001B"/>
                  <circle cx="23" cy="11" r="10" fill="#F79E1B" fillOpacity="0.85"/>
                </svg>
              </div>

              {/* Cash on Delivery Badge */}
              <div title="Cash on Delivery" className="h-5 flex items-center px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/50 text-[10px] font-black text-amber-400 tracking-wider shadow-sm">
                COD
              </div>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary-gold text-slate-400 hover:text-primary-gold flex items-center justify-center transition-all"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

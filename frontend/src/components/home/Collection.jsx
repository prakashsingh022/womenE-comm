import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Custom SVG Hanger Icon matching exact mockup icon
function HangerIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3c0 .8.3 1.5.8 2L2 13h20L14.2 7A3 3 0 0 0 12 2z" />
      <line x1="2" y1="13" x2="22" y2="13" />
    </svg>
  );
}

export default function Collection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/categories`);
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const getSlug = (name) => {
    if (!name) return 'all-products';
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <section className="py-10 sm:py-12 bg-slate-950 border-t border-b border-slate-900 relative overflow-hidden">
      {/* Background Decorative Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-1">
            <span className="text-amber-400 text-xs font-extrabold tracking-[0.25em] uppercase">Curated Collections</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white uppercase italic leading-none">
              Shop by <span className="text-amber-400">Category</span>
            </h2>
          </div>
          <Link to="/shop/all-products" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-amber-400 transition-colors group">
            Explore All Categories <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform text-amber-400" />
          </Link>
        </div>

        {/* Slightly Larger 4 Cards Per Row Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col items-center animate-pulse">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-800 mb-4" />
                <div className="h-5 w-24 bg-slate-800 rounded mb-2" />
                <div className="h-7 w-24 bg-slate-800 rounded-full" />
              </div>
            ))
          ) : categories.map((item, index) => (
            <Link
              to={`/shop/${getSlug(item.name)}`}
              key={item._id || index}
              className="group flex flex-col items-center justify-center bg-slate-900/90 border border-slate-800/90 hover:border-amber-400/60 rounded-3xl p-5 sm:p-6 lg:p-7 transition-all duration-300 hover:bg-slate-900 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1"
            >
              {/* Outer Gold Ring Circle Image - Slightly Larger (96px to 120px) */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-30 lg:h-30 rounded-full border-[3px] border-amber-500/90 p-1 flex items-center justify-center bg-slate-950 overflow-hidden shadow-inner group-hover:border-amber-400 group-hover:scale-105 transition-all duration-300">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Title Text */}
              <h3 className="text-white font-extrabold text-base sm:text-lg tracking-wide mt-4 text-center capitalize group-hover:text-amber-400 transition-colors">
                {item.name}
              </h3>

              {/* Pill Badge */}
              <div className="mt-3 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1.5 shadow-sm group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                <HangerIcon className="w-4 h-4 text-amber-400 group-hover:text-slate-950 transition-colors" />
                <span>{item.productCount || 0} pieces</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

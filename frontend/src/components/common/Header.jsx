import { Menu, Search, User, ShoppingCart, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import CartDrawer from "../cart/CartDrawer";

const logo = "/Images/logo new.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/categories`);
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const baseCategories = [
    "Just Launched",
    "Kurta Sets",
    "Kurti & Top",
    "Bottoms Wear",
    "Co-Ord Sets",
    "Tie Dye",
    "Sale",
    "Dupattas",
  ];

  const dynamicCategoryNames = categories.map(c => c.name);
  const normalize = (name) => name.toLowerCase().trim();
  const seen = new Set(baseCategories.map(normalize));

  const uniqueDynamicCategories = dynamicCategoryNames.filter(name => {
    const norm = normalize(name);
    if (seen.has(norm)) return false;
    seen.add(norm);
    return true;
  });

  const navItems = [...baseCategories, ...uniqueDynamicCategories, "All Products"];
  const getSlug = (item) => item.toLowerCase().replace(/\s+/g, '-');

  return (
    <header className="w-full bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-slate-950 text-white py-2 px-4 text-center relative overflow-hidden">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
          ✨ COD Available <span className="text-slate-500 mx-2">|</span> <span className="text-amber-400 font-extrabold">Express Shipping</span> Across India ✨
        </p>
      </div>

      {/* Main Navbar Row */}
      <div className="w-full max-w-[1536px] mx-auto px-3 sm:px-5 lg:px-6 h-20 flex items-center justify-between gap-3 sm:gap-6">

        {/* Brand Logo (Snug Pill Container Fitted to Logo Image Size) */}
        <Link
          to="/"
          className="flex-shrink-0 flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-amber-500/10 via-white to-amber-500/10 border border-amber-300/60 shadow-2xs hover:shadow-xs hover:border-amber-400 hover:scale-[1.03] transition-all duration-300 group"
        >
          <img
            src={logo}
            alt="WOMENS Logo"
            className="h-13 sm:h-15 lg:h-17 w-auto object-contain mix-blend-multiply brightness-[1.06] contrast-[0.98] group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Desktop Nav Links (Center - Clean Fit & Balanced Spacing) */}
        <nav className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 flex-1 px-2">
          {navItems.map((item, index) => {
            const slug = getSlug(item);
            const isActive = location.pathname.includes(slug);
            return (
              <Link
                to={item === "All Products" ? "/shop/all-products" : `/category/${slug}`}
                key={index}
                className={`text-[11px] xl:text-[12.5px] font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap py-1 relative group ${isActive ? "text-amber-600 font-black" : "text-slate-800 hover:text-amber-600"
                  }`}
              >
                {item}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
              </Link>
            );
          })}
        </nav>

        {/* Right Action Icons (Right - Fixed Right Padding & No Cutoff) */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 pr-2">
          {/* Search Button */}
          <button
            aria-label="Search"
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-amber-600 transition-colors"
          >
            <Search size={20} strokeWidth={2} />
          </button>

          {/* User Account Button */}
          <Link
            to="/login"
            aria-label="User Account"
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-amber-600 transition-colors"
          >
            <User size={20} strokeWidth={2} />
          </Link>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Cart"
            className="relative w-10 h-10 rounded-full flex items-center justify-center bg-slate-950 text-white hover:bg-amber-500 hover:text-slate-950 transition-all shadow-md active:scale-95"
          >
            <ShoppingCart size={19} strokeWidth={2} />
            <span className="absolute top-0 right-0 w-4.5 h-4.5 rounded-full bg-amber-400 text-slate-950 text-[9.5px] font-extrabold flex items-center justify-center border border-white shadow-sm">
              0
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors ml-1"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-8 shadow-xl space-y-4 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item, index) => (
              <Link
                to={`/category/${getSlug(item)}`}
                key={index}
                onClick={() => setIsOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-amber-600 transition-colors py-2 border-b border-slate-50"
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="pt-4 flex items-center justify-around border-t border-slate-100 text-slate-700">
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-amber-600">
              <Search size={18} /> Search
            </button>
            <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-amber-600">
              <User size={18} /> Account
            </Link>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
}

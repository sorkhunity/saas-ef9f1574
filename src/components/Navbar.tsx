import React from 'react';
import { Shield, Search, Building2, TrendingUp, PhoneCall, UserCheck, Menu, X, ShoppingCart, Store, Crown, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  activePersona: 'sarah' | 'haj_reza';
  setActivePersona: (persona: 'sarah' | 'haj_reza') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, activePersona, setActivePersona, searchTerm, setSearchTerm, cartCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#2B303A]/95 backdrop-blur-md border-b border-[#2B303A]/30 shadow-lg text-[#F4F4F9]">
      {/* Persona & Brand Top Strip */}
      <div className="bg-[#2B303A] border-b border-white/10 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-white/80">
            <Sparkles className="w-3.5 h-3.5 text-[#D65A31]" />
            <span>پلتفرم تخصصی بازارگاه آهن و فولاد ایران با transparency قیمت صددرصدی</span>
          </div>
          
          {/* Persona Switcher per User Request */}
          <div className="flex items-center gap-2 bg-black/30 p-1 rounded-lg border border-white/10">
            <span className="text-white/60 ms-1 font-medium">حالت نمایشی (پرسونا):</span>
            <button
              onClick={() => setActivePersona?.('sarah')}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 text-xs font-medium ${
                activePersona === 'sarah'
                  ? 'bg-[#D65A31] text-white shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>مهندس سارا (انبوه‌ساز)</span>
            </button>
            <button
              onClick={() => setActivePersona?.('haj_reza')}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 text-xs font-medium ${
                activePersona === 'haj_reza'
                  ? 'bg-[#D65A31] text-white shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>حاج رضا (مدیر حجره شادآباد)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView?.('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D65A31] to-[#b44520] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl tracking-tight text-white">تیمچه آهن</span>
              <span className="bg-[#D65A31]/20 text-[#D65A31] text-[10px] px-2 py-0.5 rounded-full font-bold border border-[#D65A31]/30">بازار زنده</span>
            </div>
            <p className="text-xs text-[#F4F4F9]/70">گذرگاه امن معاملات مستقیم فولاد و آهن</p>
          </div>
        </div>

        {/* Search Bar in Header */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm?.(e.target.value)}
              placeholder="جستجوی میلگرد A3، تیرآهن ۱۴، کارخانه ذوب آهن..."
              className="w-full bg-[#2B303A]/80 border border-white/20 rounded-xl py-2.5 pe-4 ps-11 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D65A31] focus:ring-1 focus:ring-[#D65A31] transition-all"
            />
            <Search className="w-4 h-4 text-white/40 absolute start-3.5 top-3.5" />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 font-medium text-sm">
          <button
            onClick={() => setCurrentView?.('home')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentView === 'home' ? 'bg-white/10 text-[#D65A31] font-bold' : 'text-[#F4F4F9]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => setCurrentView?.('inventory')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              currentView === 'inventory' ? 'bg-white/10 text-[#D65A31] font-bold' : 'text-[#F4F4F9]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>فهرست زنده موجودی</span>
          </button>
          <button
            onClick={() => setCurrentView?.('vendor')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              currentView === 'vendor' ? 'bg-white/10 text-[#D65A31] font-bold' : 'text-[#F4F4F9]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>پنل حاج رضا (فروشنده)</span>
          </button>
          <button
            onClick={() => setCurrentView?.('pricing')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              currentView === 'pricing' ? 'bg-white/10 text-[#D65A31] font-bold' : 'text-[#F4F4F9]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Crown className="w-4 h-4 text-amber-400" />
            <span>اشتراک حجره‌ها</span>
          </button>
        </nav>

        {/* Action Call */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentView?.('inventory')}
            className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="سبد استعلام قیمت"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -end-1 bg-[#D65A31] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setCurrentView?.('pricing')}
            className="hidden sm:inline-flex items-center gap-2 bg-[#D65A31] hover:bg-[#b44520] text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-[#D65A31]/20 transition-all text-sm"
          >
            <PhoneCall className="w-4 h-4" />
            <span>درخواست لید مستقیم</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/10 text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#2B303A] border-b border-white/10 px-4 pt-2 pb-6 space-y-2">
          <div className="mb-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm?.(e.target.value)}
              placeholder="جستجوی میلگرد، تیرآهن..."
              className="w-full bg-black/40 border border-white/20 rounded-xl py-2 px-4 text-sm text-white placeholder-white/40"
            />
          </div>
          <button
            onClick={() => { setCurrentView?.('home'); setMobileMenuOpen(false); }}
            className="w-full text-start py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium"
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => { setCurrentView?.('inventory'); setMobileMenuOpen(false); }}
            className="w-full text-start py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium"
          >
            فهرست زنده موجودی و بازارگاه
          </button>
          <button
            onClick={() => { setCurrentView?.('vendor'); setMobileMenuOpen(false); }}
            className="w-full text-start py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium"
          >
            پنل فروشنده (حاج رضا)
          </button>
          <button
            onClick={() => { setCurrentView?.('pricing'); setMobileMenuOpen(false); }}
            className="w-full text-start py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium flex items-center justify-between"
          >
            <span>اشتراک‌های تیمچه و غرفه‌ها</span>
            <Crown className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      )}
    </header>
  );
};

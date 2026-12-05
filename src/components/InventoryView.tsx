import React, { useState } from 'react';
import { InventoryItem, VendorStall } from '../types';
import { Search, Filter, ShieldCheck, MapPin, ArrowUpRight, ArrowDownRight, Layers, ExternalLink, CheckCircle2 } from 'lucide-react';

interface InventoryViewProps {
  inventory: InventoryItem[];
  stalls: VendorStall[];
  onSelectProduct: (item: InventoryItem) => void;
  onSelectStall: (stall: VendorStall) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ inventory = [], stalls, onSelectProduct, onSelectStall }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFactory, setSelectedFactory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest');

  const categories = [
    { id: 'all', label: 'همه محصولات آهن‌آلات' },
    { id: 'rebar', label: 'میلگرد ساختمانی' },
    { id: 'beam', label: 'تیرآهن IPE' },
    { id: 'sheet', label: 'ورق سیاه و صنعتی' },
    { id: 'profile', label: 'قوطی و پروفیل' }
  ];

  const factories = ['all', 'ذوب آهن اصفهان', 'فولاد خوزستان / فایکو', 'فولاد مبارکه اصفهان', 'رامهرمز', 'فایکو (مازندران)', 'کرمانشاه'];

  // Filter & sort logic
  const filteredItems = inventory.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.factory.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.standard.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesFactory = selectedFactory === 'all' || item.factory.includes(selectedFactory);
    return matchesSearch && matchesCategory && matchesFactory;
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.pricePerKg - b.pricePerKg;
    if (sortBy === 'price_desc') return b.pricePerKg - a.pricePerKg;
    return 0; // default
  });

  return (
    <div className="min-h-dvh bg-[#2B303A] text-[#F4F4F9] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Search Bar */}
        <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D65A31]/20 text-[#D65A31] border border-[#D65A31]/30">
              <Layers className="w-3.5 h-3.5" />
              فهرست زنده بازارگاه شادآباد و آهن‌مکان
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              استعلام قیمت لحظه‌ای و موجودی بازار آهن
            </h1>
            <p className="text-sm text-[#F4F4F9]/70 leading-relaxed">
              ارتباط مستقیم با حجره‌داران بدون واسطه. قیمت‌ها هر ۱۵ دقیقه به‌روزرسانی می‌شوند.
            </p>

            <div className="relative pt-2">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F4F4F9]/40" />
              <input
                type="text"
                placeholder="جستجو بر اساس نام محصول، سایز (مثل ۱۴)، کارخانه یا استاندارد (A3)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl pr-12 pl-4 py-3.5 text-sm text-white placeholder-[#F4F4F9]/40 focus:outline-none focus:border-[#D65A31] transition-all"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[#3A414D]">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#D65A31] text-white shadow-lg shadow-[#D65A31]/30'
                    : 'bg-[#2B303A] text-[#F4F4F9]/80 border border-[#3A414D] hover:bg-[#3A414D]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filters & Sorting Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#323842] border border-[#3A414D] rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-[#D65A31]" />
            <span className="text-xs sm:text-sm font-medium text-[#F4F4F9]/90">فیلتر کارخانه:</span>
            <select
              value={selectedFactory}
              onChange={(e) => setSelectedFactory(e.target.value)}
              className="bg-[#2B303A] border border-[#3A414D] rounded-lg px-3 py-1.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D65A31]"
            >
              <option value="all">تمام کارخانه‌ها</option>
              {factories.filter(f => f !== 'all').map(fac => (
                <option key={fac} value={fac}>{fac}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-medium text-[#F4F4F9]/90">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#2B303A] border border-[#3A414D] rounded-lg px-3 py-1.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D65A31]"
            >
              <option value="newest">تازه‌ترین به‌روزرسانی</option>
              <option value="price_asc">ارزان‌ترین قیمت (کیلویی)</option>
              <option value="price_desc">گران‌ترین قیمت (کیلویی)</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-12 text-center space-y-4">
            <Layers className="w-12 h-12 text-[#D65A31] mx-auto opacity-60" />
            <h3 className="text-lg font-bold text-white">محصولی با این مشخصات یافت نشد</h3>
            <p className="text-sm text-[#F4F4F9]/60 max-w-md mx-auto">
              لطفاً عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را به حالت «همه محصولات» بازگردانید.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedFactory('all'); }}
              className="px-5 py-2.5 rounded-xl bg-[#D65A31] text-white text-xs font-semibold hover:bg-[#c24e27] transition-all"
            >
              پاک کردن فیلترها
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => onSelectProduct?.(item)}
                className="group bg-[#323842] border border-[#3A414D] hover:border-[#D65A31]/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Image & Badge */}
                <div className="relative h-48 overflow-hidden bg-[#2B303A]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#323842] via-transparent to-black/40"></div>
                  
                  <div className="absolute top-3 right-3 flex gap-2">
                    {item.isVerified && (
                      <span className="inline-flex items-center gap-1 bg-[#2B303A]/90 backdrop-blur-md text-[#D65A31] text-xs font-bold px-2.5 py-1 rounded-lg border border-[#D65A31]/30">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        تایید تیمچه
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-white/90 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
                      {item.categoryLabel}
                    </span>
                    <span className="text-xs text-[#F4F4F9]/80 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
                      {item.updatedAt}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#F4F4F9]/60">
                      <span>کارخانه: <strong className="text-white">{item.factory}</strong></span>
                      <span>استاندارد: <strong className="text-[#D65A31]">{item.standard}</strong></span>
                    </div>

                    <h2 className="text-base font-bold text-white group-hover:text-[#D65A31] transition-colors line-clamp-2">
                      {item.title}
                    </h2>

                    <div className="flex items-center gap-1.5 text-xs text-[#F4F4F9]/70">
                      <MapPin className="w-3.5 h-3.5 text-[#D65A31]" />
                      <span>{item.location} ({item.vendorName})</span>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-4 border-t border-[#3A414D] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-[#F4F4F9]/50">قیمت هر کیلوگرم</div>
                      <div className="text-lg font-black text-white">
                        {(item.pricePerKg ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-[#F4F4F9]/70">تومان</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct?.(item);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#D65A31] hover:bg-[#c24e27] text-white text-xs font-bold transition-all shadow-md shadow-[#D65A31]/20 flex items-center gap-1"
                    >
                      استعلام و لید
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

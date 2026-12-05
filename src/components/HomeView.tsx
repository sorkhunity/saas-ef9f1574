import React, { useState, useEffect } from 'react';
import { InventoryItem, VendorStall } from '../types';
import { Building2, ShieldCheck, TrendingUp, Search, MapPin, ArrowLeft, Star, PhoneCall, CheckCircle } from 'lucide-react';

interface HomeViewProps {
  stalls: VendorStall[];
  products: InventoryItem[];
  onSelectStall: (stall: VendorStall) => void;
  onSelectProduct: (product: InventoryItem) => void;
  onNavigate: (route: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ stalls = [], products = [], onSelectStall, onSelectProduct, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProducts = products.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.factory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner with Image & Lead Gate */}
      <section className="relative bg-gradient-to-b from-[#323842] to-[#2B303A] border-b border-white/10 py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-start">
              <div className="inline-flex items-center gap-2 bg-[#D65A31]/15 text-[#D65A31] border border-[#D65A31]/30 px-3.5 py-1.5 rounded-full text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>بازارگاه رسمی آهن‌آلات شادآباد و بورس فولاد تهران</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                دیجیتال‌سازی حجره‌های آهن‌فروشی <span className="text-[#D65A31]">شادآباد</span>
              </h1>
              <p className="text-base text-[#F4F4F9]/90 leading-relaxed max-w-2xl font-normal">
                قیمت لحظه‌ای میلگرد، تیرآهن و ورق با عیار استاندارد و باسکول مستقیم از انبار حجره‌داران معتبر تهران. بدون واسطه، با شفافیت صددرصد و دسترسی فوری به خط ویژه تامین‌کنندگان.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate?.('inventory')}
                  className="bg-[#D65A31] hover:bg-[#c24e27] text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-[#D65A31]/30 transition-all flex items-center gap-2.5 text-base"
                >
                  <span>مشاهده فهرست زنده میلگرد و تیرآهن</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate?.('vendor')}
                  className="bg-[#323842] hover:bg-[#3A414D] text-white border border-white/15 font-bold px-7 py-4 rounded-xl transition-all text-base"
                >
                  ورود به پنل مدیریت قیمت حجره‌داران
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
                <div>
                  <div className="text-2xl font-black text-white">۱۴۰+</div>
                  <div className="text-xs text-[#F4F4F9]/80 mt-1">حجره فعال در شادآباد</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-[#D65A31]">لحظه‌ای</div>
                  <div className="text-xs text-[#F4F4F9]/80 mt-1">به‌روزرسانی قیمت‌ها</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۱۰۰٪</div>
                  <div className="text-xs text-[#F4F4F9]/80 mt-1">ضمانت اصالت و باسکول</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#3A414D]/60 group">
                <img
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg"
                  alt="محیط کار و انبار آهن‌آلات شادآباد"
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
                  <div className="bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/15">
                    <div className="flex items-center justify-between text-xs text-[#F4F4F9]/90 mb-1">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#D65A31]" />
                        حجره نمونه: آهن‌آلات حاج رضا
                      </span>
                      <span className="text-emerald-400 font-bold">● آنلاین</span>
                    </div>
                    <p className="text-xs text-[#F4F4F9]/80">عرضه‌کننده مستقیم میلگرد ذوب‌آهن اصفهان و رول‌برگ فولادی</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Stalls Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-[#D65A31] uppercase tracking-wider">مراکز اصلی بازارگاه</div>
            <h2 className="text-2xl font-black text-white mt-1">حجره‌های برجسته بازار آهن شادآباد</h2>
          </div>
          <button
            onClick={() => onNavigate?.('inventory')}
            className="text-sm font-bold text-[#D65A31] hover:underline flex items-center gap-1"
          >
            مشاهده همه حجره‌ها و انبارها <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stalls.slice(0, 3).map((stall) => (
            <div
              key={stall.id}
              onClick={() => onSelectStall?.(stall)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectStall?.(stall);
                }
              }}
              className="bg-[#323842] border border-[#3A414D] hover:border-[#D65A31] rounded-2xl p-6 shadow-xl transition-all cursor-pointer group space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#2B303A] border border-[#3A414D] flex items-center justify-center text-[#D65A31] font-black text-lg group-hover:bg-[#D65A31] group-hover:text-white transition-colors">
                  {stall.name.charAt(0)}
                </div>
                <span className="text-xs font-bold bg-[#D65A31]/15 text-[#D65A31] px-3 py-1 rounded-full border border-[#D65A31]/30">
                  {stall.tier === 'gold' ? 'پلن طلایی (ویژه)' : 'پلن برنزی'}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black text-white group-hover:text-[#D65A31] transition-colors">{stall.name}</h3>
                <p className="text-xs text-[#F4F4F9]/90 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D65A31] shrink-0" />
                  {stall.location}
                </p>
              </div>

              <div className="pt-4 border-t border-[#3A414D] flex items-center justify-between text-xs text-[#F4F4F9]/80">
                <span>مسئول حجره: <strong className="text-white">{stall.ownerName}</strong></span>
                <span className="text-[#D65A31] font-bold group-hover:translate-x-[-4px] transition-transform flex items-center gap-1">
                  ورود به انبار <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Market Inventory Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-[#D65A31] uppercase tracking-wider">نرخ‌های لحظه‌ای</div>
            <h2 className="text-2xl font-black text-white mt-1">تخته‌سیاه زنده قیمت میلگرد و پروفیل</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#323842] p-1.5 rounded-xl border border-[#3A414D]">
            {['all', 'rebar', 'beam', 'sheet', 'profile'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#D65A31] text-white shadow'
                    : 'text-[#F4F4F9]/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat === 'all' && 'همه اقلام'}
                {cat === 'rebar' && 'میلگرد'}
                {cat === 'beam' && 'تیرآهن'}
                {cat === 'sheet' && 'ورق'}
                {cat === 'profile' && 'قوطی و پروفیل'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectProduct?.(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectProduct?.(item);
                }
              }}
              className="bg-[#323842] border border-[#3A414D] hover:border-[#D65A31] rounded-2xl p-6 shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-[#2B303A] text-[#F4F4F9]/90 px-3 py-1 rounded-lg border border-[#3A414D]">
                    {item.factory}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> تایید باسکول
                  </span>
                </div>

                <h3 className="text-lg font-black text-white group-hover:text-[#D65A31] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#F4F4F9]/90 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3A414D] flex items-end justify-between">
                <div>
                  <span className="text-xs text-[#F4F4F9]/70">قیمت هر کیلوگرم:</span>
                  <div className="text-xl font-black text-white mt-0.5">
                    {(item.pricePerKg ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-[#F4F4F9]/80">تومان</span>
                  </div>
                </div>

                <span className="bg-[#D65A31]/15 group-hover:bg-[#D65A31] text-[#D65A31] group-hover:text-white font-bold text-xs px-4 py-2 rounded-xl transition-all">
                  درخواست لید / خرید
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Enterprise Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-[#323842] border border-[#3A414D] rounded-3xl p-8 sm:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D65A31]/15 text-[#D65A31] flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">تاییدیه باسکول رسمی</h3>
            <p className="text-sm text-[#F4F4F9]/90 leading-relaxed">
              تمام بارهای ثبت شده در تیمچه آهن دارای برگ باسکول دیجیتال و تضمین وزن واقعی در مبدا شادآباد هستند.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D65A31]/15 text-[#D65A31] flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">دروازه لید انبوه‌سازان</h3>
            <p className="text-sm text-[#F4F4F9]/90 leading-relaxed">
              ارتباط مستقیم مهندسین پروژه‌های ساختمانی با حجره‌داران برتر بدون واسطه‌گری و با قیمت کاملاً رقابتی بازار.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D65A31]/15 text-[#D65A31] flex items-center justify-center font-bold">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">پشتیبانی و تالار معاملات</h3>
            <p className="text-sm text-[#F4F4F9]/90 leading-relaxed">
              خط ویژه پاسخگویی و هماهنگی بارگیری سریع در تمامی روزهای کاری هفته از ساعت ۸ صبح الی ۱۸ عصر.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

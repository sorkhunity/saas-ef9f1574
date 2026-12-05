import React from 'react';
import { Building2, ShieldCheck, PhoneCall, MapPin, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2B303A] text-[#F4F4F9] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D65A31] flex items-center justify-center text-white font-bold shadow">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-black text-xl text-white">تیمچه آهن</span>
            </div>
            <p className="text-sm text-[#F4F4F9]/70 leading-relaxed">
              پلتفرم SaaS بازارگاه تخصصی انتقال بازار سنتی آهن‌فروشان شادآباد و آهن‌مکانی به بستر دیجیتال با شفافیت کامل قیمت و ارتباط مستقیم.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D65A31] font-bold bg-[#D65A31]/10 px-3 py-1.5 rounded-lg w-fit border border-[#D65A31]/20">
              <ShieldCheck className="w-4 h-4" />
              <span>دارای نماد اعتماد و مجوز رسمی اصناف</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-base border-s-2 border-[#D65A31] ps-2">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-[#F4F4F9]/70">
              <li><a href="#/inventory" className="hover:text-[#D65A31] transition-colors">فهرست زنده میلگرد و تیرآهن</a></li>
              <li><a href="#/home" className="hover:text-[#D65A31] transition-colors">نمای پانورامای حجره‌های شادآباد</a></li>
              <li><a href="#/pricing" className="hover:text-[#D65A31] transition-colors">تعرفه‌ها و اشتراک برنزی/طلایی</a></li>
              <li><a href="#/vendor" className="hover:text-[#D65A31] transition-colors">پنل اختصاصی مدیریت قیمت فروشنده</a></li>
            </ul>
          </div>

          {/* Hubs */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-base border-s-2 border-[#D65A31] ps-2">مراکز اصلی آهن ایران</h3>
            <ul className="space-y-2 text-sm text-[#F4F4F9]/70">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D65A31]" /> بازار آهن شادآباد (تهران)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D65A31]" /> مکان آهن‌فروشان (تهران)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D65A31]" /> بازار آهن اصفهان (ذوب‌آهن)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D65A31]" /> شهرک صنعتی تبریز</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-base border-s-2 border-[#D65A31] ps-2">ارتباط با پشتیبانی تیمچه</h3>
            <div className="space-y-3 text-sm text-[#F4F4F9]/70">
              <div className="flex items-center gap-2.5 bg-black/30 p-2.5 rounded-xl border border-white/10">
                <PhoneCall className="w-4 h-4 text-[#D65A31]" />
                <span className="font-bold text-white">۰۲۱-۵۵۵۵۷۸۹۰ (خط ویژه تالار)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-black/30 p-2.5 rounded-xl border border-white/10">
                <Mail className="w-4 h-4 text-[#D65A31]" />
                <span className="text-white/90">support@timchehahan.ir</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4F4F9]/50">
          <p>© ۱۴۰۳ تیمچه آهن. تمامی حقوق برای بازارگاه دیجیتال فولاد محفوظ است.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl transition-colors"
          >
            <span>بازگشت به بالای صفحه</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

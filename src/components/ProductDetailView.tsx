import React, { useState } from 'react';
import { InventoryItem, VendorStall } from '../types';
import { ShieldCheck, MapPin, PhoneCall, CheckCircle2, ArrowRight, Scale, Factory, Calendar, AlertCircle, Lock } from 'lucide-react';

interface ProductDetailViewProps {
  item: InventoryItem;
  stalls: VendorStall[];
  onBack: () => void;
  onOpenLeadGate: (item: InventoryItem) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ item = {}, stalls = [], onBack, onOpenLeadGate }) => {
  const [orderTons, setOrderTons] = useState<number>(Math.max(item.minOrderTons, 5));
  const stall = stalls.find(s => s.id === item.vendorId) || stalls[0];

  const totalKg = orderTons * 1000;
  const totalPriceToman = totalKg * item.pricePerKg;

  return (
    <div className="min-h-dvh bg-[#2B303A] text-[#F4F4F9] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Breadcrumb / Back */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F4F9]/70 hover:text-white bg-[#323842] border border-[#3A414D] px-4 py-2 rounded-xl transition-all"
        >
          <ArrowRight className="w-4 h-4 text-[#D65A31]" />
          بازگشت به فهرست موجودی بازارگاه
        </button>

        {/* Main Grid: Info + Sticky Buy Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left/Main Column: Specs & Stall details (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Header Card */}
            <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D65A31]/20 text-[#D65A31] border border-[#D65A31]/30">
                  {item.categoryLabel}
                </span>
                <span className="text-xs text-[#F4F4F9]/60">
                  آخرین به‌روزرسانی: {item.updatedAt}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                {item.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#F4F4F9]/80 pt-2">
                <div className="flex items-center gap-1.5 bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D]">
                  <Factory className="w-4 h-4 text-[#D65A31]" />
                  <span>کارخانه: <strong>{item.factory}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D]">
                  <Scale className="w-4 h-4 text-[#D65A31]" />
                  <span>استاندارد: <strong>{item.standard}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D]">
                  <MapPin className="w-4 h-4 text-[#D65A31]" />
                  <span>موقعیت: <strong>{item.location}</strong></span>
                </div>
              </div>

              {/* Product Image */}
              <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden bg-[#2B303A] border border-[#3A414D]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 bg-[#2B303A]/90 backdrop-blur-md text-[#D65A31] text-xs font-bold px-3 py-1.5 rounded-xl border border-[#D65A31]/30 shadow-lg">
                    <ShieldCheck className="w-4 h-4" />
                    تایید شده تیمچه آهن
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3 pt-2">
                <h3 className="text-base font-bold text-white">توضیحات و مشخصات فنی</h3>
                <p className="text-sm text-[#F4F4F9]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Factory Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#3A414D]">
                <div className="bg-[#2B303A] p-4 rounded-xl border border-[#3A414D]">
                  <div className="text-[11px] text-[#F4F4F9]/50">وزن هر شاخه‌/واحد</div>
                  <div className="text-sm font-bold text-white mt-1">{item.weightKg} کیلوگرم</div>
                </div>
                <div className="bg-[#2B303A] p-4 rounded-xl border border-[#3A414D]">
                  <div className="text-[11px] text-[#F4F4F9]/50">حداقل سفارش</div>
                  <div className="text-sm font-bold text-[#D65A31] mt-1">{item.minOrderTons} تن</div>
                </div>
                <div className="bg-[#2B303A] p-4 rounded-xl border border-[#3A414D]">
                  <div className="text-[11px] text-[#F4F4F9]/50">وضعیت موجودی</div>
                  <div className="text-sm font-bold text-emerald-400 mt-1">موجودی انبار زنده</div>
                </div>
                <div className="bg-[#2B303A] p-4 rounded-xl border border-[#3A414D]">
                  <div className="text-[11px] text-[#F4F4F9]/50">گواهی آنالیز</div>
                  <div className="text-sm font-bold text-white mt-1">دارد (پلاک‌کوب)</div>
                </div>
              </div>
            </div>

            {/* Vendor Stall Card */}
            <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#D65A31] font-semibold">تامین‌کننده تایید شده</span>
                  <h3 className="text-lg font-black text-white">{stall.name}</h3>
                </div>
                <div className="text-left">
                  <span className="text-xs bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D] font-bold text-amber-400">
                    ⭐ {stall.rating} ({stall.totalDeals} معامله موفق)
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#F4F4F9]/80">
                {stall.description}
              </p>

              <div className="flex items-center gap-2 text-xs text-[#F4F4F9]/60">
                <MapPin className="w-4 h-4 text-[#D65A31]" />
                <span>{stall.location}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Buy Box & Lead Gate Trigger */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[#323842] border border-[#3A414D] rounded-2xl p-6 shadow-2xl space-y-6">
              
              <div className="border-b border-[#3A414D] pb-4">
                <span className="text-xs text-[#F4F4F9]/60">قیمت مصرف‌کننده / عمده</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-black text-white">
                    {(item.pricePerKg ?? 0).toLocaleString('fa-IR')}
                  </span>
                  <span className="text-xs text-[#F4F4F9]/80">تومان / کیلوگرم</span>
                </div>
              </div>

              {/* Tonnage Selector */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-[#F4F4F9]/90">
                  انتخاب تناژ درخواستی (تن):
                </label>
                <div className="flex items-center gap-2">
                  {[2, 5, 10, 25, 50].map(t => (
                    <button
                      key={t}
                      onClick={() => setOrderTons(t)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        orderTons === t
                          ? 'bg-[#D65A31] text-white shadow-md'
                          : 'bg-[#2B303A] text-[#F4F4F9]/80 border border-[#3A414D] hover:bg-[#3A414D]'
                      }`}
                    >
                      {t} ت
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[#F4F4F9]/60">حداقل سفارش این بار:</span>
                  <span className="text-xs font-bold text-[#D65A31]">{item.minOrderTons} تن</span>
                </div>
              </div>

              {/* Price Calculation Box */}
              <div className="bg-[#2B303A] border border-[#3A414D] rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-xs text-[#F4F4F9]/70">
                  <span>وزن کل:</span>
                  <span className="font-bold text-white">{(totalKg ?? 0).toLocaleString('fa-IR')} کیلوگرم</span>
                </div>
                <div className="flex justify-between text-xs text-[#F4F4F9]/70">
                  <span>نرخ هر کیلو:</span>
                  <span className="font-bold text-white">{(item.pricePerKg ?? 0).toLocaleString('fa-IR')} تومان</span>
                </div>
                <div className="pt-2 border-t border-[#3A414D] flex justify-between items-center">
                  <span className="text-xs font-bold text-white">مبلغ کل تخمینی:</span>
                  <span className="text-base font-black text-[#D65A31]">
                    {(totalPriceToman ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal">تومان</span>
                  </span>
                </div>
              </div>

              {/* Secure Lead Gate CTA Button */}
              <div className="space-y-3">
                <button
                  onClick={() => onOpenLeadGate?.(item)}
                  className="w-full bg-[#D65A31] hover:bg-[#c24e27] text-white font-bold py-3.5 px-4 rounded-xl shadow-xl shadow-[#D65A31]/30 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  دریافت شماره تماس مستقیم فروشنده
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#F4F4F9]/60">
                  <Lock className="w-3.5 h-3.5 text-[#D65A31]" />
                  <span>دروازه امن لید (تایید شماره موبایل با OTP)</span>
                </div>
              </div>

              {/* Guarantee info */}
              <div className="bg-[#2B303A]/50 border border-[#3A414D] rounded-xl p-3 text-xs text-[#F4F4F9]/70 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>تضمین سلامت معامله تیمچه</span>
                </div>
                <p className="text-[11px] text-[#F4F4F9]/60 leading-relaxed">
                  با تایید لید، شماره تماس مستقیم حاج رضا یا مدیر فروش در اختیارتان قرار گرفته و فاکتور رسمی صادر می‌شود.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

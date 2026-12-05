import React, { useState } from 'react';
import { SubscriptionPlan } from '../types';
import { CheckCircle, Shield, Award, Zap, Download, ArrowRight } from 'lucide-react';

interface PricingViewProps {
  plans: SubscriptionPlan[];
  onSelectPlan: (planId: 'bronze' | 'gold') => void;
  onNavigate: (route: string) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ plans = [], onSelectPlan, onNavigate }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<'bronze' | 'gold' | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState<string>('');

  const handleOpenCheckout = (planId: 'bronze' | 'gold') => {
    setSelectedPlanId(planId);
    setIsCheckoutOpen(true);
    setIsSuccess(false);
  };

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setInvoiceNumber('FAC-' + Math.floor(100000 + Math.random() * 900000));
    setIsSuccess(true);
    if (selectedPlanId) {
      onSelectPlan?.(selectedPlanId);
    }
  };

  const currentPlanObj = plans.find(p => p.id === selectedPlanId);

  return (
    <div className="min-h-dvh bg-[#2B303A] text-[#F4F4F9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-bold bg-[#D65A31]/20 text-[#D65A31] border border-[#D65A31]/30 px-3 py-1 rounded-full inline-block">
            اشتراک‌های حرفه‌ای بازارگاه تیمچه آهن
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            پلن‌های فروشندگی و غرفه‌داری زنده
          </h1>
          <p className="text-sm text-[#F4F4F9]/70 leading-relaxed">
            با ارتقای حساب کاربری خود به پلن‌های برنزی یا طلایی، قیمت‌های خود را به هزاران انبوه‌ساز و مهندس خریدار در سراسر کشور بدون واسطه عرضه کنید.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {plans.map(plan => {
            const isGold = plan.id === 'gold';
            return (
              <div
                key={plan.id}
                className={`bg-[#323842] border rounded-3xl p-8 shadow-2xl flex flex-col justify-between transition-all relative ${
                  isGold ? 'border-[#D65A31] ring-2 ring-[#D65A31]/30' : 'border-[#3A414D]'
                }`}
              >
                {isGold && (
                  <div className="absolute -top-4 right-8 bg-[#D65A31] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Award className="w-4 h-4" /> پیشنهاد ویژه حجره‌داران شادآباد
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black text-white">{plan.name}</h3>
                    <p className="text-xs text-[#F4F4F9]/60 mt-1">{plan.recommendedFor}</p>
                  </div>

                  <div className="flex items-baseline gap-2 pb-6 border-b border-[#3A414D]">
                    <span className="text-3xl sm:text-4xl font-black text-white">{plan.priceFormatted}</span>
                    <span className="text-xs text-[#F4F4F9]/60">/ ماهانه</span>
                  </div>

                  <ul className="space-y-3.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#F4F4F9]/90">
                        <CheckCircle className="w-5 h-5 text-[#D65A31] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-8 border-t border-[#3A414D]">
                  <button
                    onClick={() => handleOpenCheckout(plan.id)}
                    className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                      isGold
                        ? 'bg-[#D65A31] hover:bg-[#c24e27] text-white shadow-[#D65A31]/30'
                        : 'bg-[#2B303A] hover:bg-[#3A414D] text-white border border-[#3A414D]'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    انتخاب و فعال‌سازی {plan.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ or Trust Section */}
        <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-white font-black text-lg">
            <Shield className="w-5 h-5 text-[#D65A31]" />
            چرا تیمچه آهن را برای فروش مستقیم انتخاب کنیم؟
          </div>
          <p className="text-sm text-[#F4F4F9]/70 leading-relaxed">
            بازارگاه تیمچه آهن با حذف واسطه‌ها و اتصال مستقیم حجره‌داران بازار شادآباد و آهن‌مکان به انبوه‌سازان سراسر کشور، بالاترین سرعت فروش و نقدشوندگی بار را با شفافیت کامل تضمین می‌کند.
          </p>
        </div>

        {/* Checkout Modal */}
        {isCheckoutOpen && currentPlanObj && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#323842] border border-[#3A414D] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#3A414D] pb-4">
                <h3 className="text-lg font-black text-white">تکمیل اشتراک {currentPlanObj.name}</h3>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="text-[#F4F4F9]/60 hover:text-white text-sm font-bold bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D]"
                >
                  ✕ بستن
                </button>
              </div>

              {!isSuccess ? (
                <form onSubmit={handleSimulatePayment} className="space-y-4">
                  <div className="bg-[#2B303A] border border-[#3A414D] rounded-2xl p-4 space-y-2">
                    <div className="flex justify-between text-xs text-[#F4F4F9]/70">
                      <span>مبلغ قابل پرداخت:</span>
                      <span className="font-bold text-white">{currentPlanObj.priceFormatted}</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#F4F4F9]/70">
                      <span>مدت اعتبار:</span>
                      <span className="font-bold text-white">۳۰ روز تقویمی</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">نام حجره یا بنگاه:</label>
                    <input
                      type="text"
                      defaultValue="حجره آهن‌آلات حاج رضا و پسران"
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">شماره کارت بانکی (شبیه‌ساز پرداخت امن):</label>
                    <input
                      type="text"
                      defaultValue="۶۰۳۷ ۹971 **** ۱۲۳۴"
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D65A31] hover:bg-[#c24e27] text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-[#D65A31]/30 transition-all text-sm mt-4"
                  >
                    تایید و پرداخت تستی موفق ({currentPlanObj.priceFormatted})
                  </button>
                </form>
              ) : (
                <div className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-white">پرداخت موفق و اشتراک فعال شد!</h4>
                    <p className="text-xs text-[#F4F4F9]/60 mt-1">شماره پیگیری / فاکتور رسمی: <strong className="text-white font-mono">{invoiceNumber}</strong></p>
                  </div>

                  <div className="bg-[#2B303A] border border-[#3A414D] rounded-xl p-4 text-xs space-y-2 text-right">
                    <div className="flex justify-between">
                      <span className="text-[#F4F4F9]/60">نام پلن:</span>
                      <span className="font-bold text-white">{currentPlanObj.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F4F4F9]/60">مبلغ واریزی:</span>
                      <span className="font-bold text-white">{currentPlanObj.priceFormatted}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F4F4F9]/60">وضعیت غرفه:</span>
                      <span className="text-emerald-400 font-bold">تایید شده و فعال در بازارگاه</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setIsCheckoutOpen(false);
                        onNavigate?.('vendor_dashboard');
                      }}
                      className="flex-1 bg-[#D65A31] hover:bg-[#c24e27] text-white py-3 rounded-xl font-bold text-xs shadow-lg"
                    >
                      ورود به پنل مدیریت حاج رضا
                    </button>
                    <button
                      onClick={() => setIsCheckoutOpen(false)}
                      className="px-4 py-3 bg-[#2B303A] hover:bg-[#3A414D] text-white rounded-xl text-xs font-bold border border-[#3A414D]"
                    >
                      بستن
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

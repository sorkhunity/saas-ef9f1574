import React, { useState } from 'react';
import { InventoryItem, LeadInquiry } from '../types';
import { Plus, Edit3, Trash2, CheckCircle, Package, Clock, TrendingUp, AlertTriangle } from 'lucide-react';

interface VendorDashboardProps {
  inventory: InventoryItem[];
  onUpdatePrice: (itemId: string, newPrice: number) => void;
  onAddItem: (newItem: Omit<InventoryItem, 'id' | 'updatedAt'>) => void;
  onDeleteItem: (itemId: string) => void;
  inquiries: LeadInquiry[];
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ inventory = [], onUpdatePrice, onAddItem, onDeleteItem, inquiries = [] }) => {
  // Haj Reza's items are vendorId: 'stall_haj_reza'
  const myItems = inventory.filter(i => i.vendorId === 'stall_haj_reza');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // New item form state
  const [formTitle, setFormTitle] = useState('میلگرد آجدار A3 (سایز ۱۸)');
  const [formCategory, setFormCategory] = useState<'rebar' | 'beam' | 'sheet' | 'profile'>('rebar');
  const [formFactory, setFormFactory] = useState('ذوب آهن اصفهان');
  const [formStandard, setFormStandard] = useState('A3');
  const [formPrice, setFormPrice] = useState('25800');
  const [formMinTons, setFormMinTons] = useState('2');
  const [formWeight, setFormWeight] = useState('2.0');
  const [formDesc, setFormDesc] = useState('بار تازه باسکول شده انبار شادآباد، آماده بارگیری فوری.');

  const handleSavePrice = (id: string) => {
    const num = parseInt(tempPrice);
    if (!isNaN(num) && num > 0) {
      onUpdatePrice?.(id, num);
      setSuccessMsg('قیمت کالا با موفقیت در بازارگاه به‌روز شد.');
      setTimeout(() => setSuccessMsg(null), 3500);
    }
    setEditingId(null);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseInt(formPrice);
    const weightNum = parseFloat(formWeight);
    const minTonsNum = parseInt(formMinTons);

    if (isNaN(priceNum) || priceNum <= 0) return;

    onAddItem?.({
      title: formTitle,
      category: formCategory,
      categoryLabel: formCategory === 'rebar' ? 'میلگرد ساختمانی' : formCategory === 'beam' ? 'تیرآهن' : 'ورق فلزی',
      factory: formFactory,
      standard: formStandard,
      size: 'سایز جدید',
      thicknessOrSize: 'استاندارد',
      weightKg: isNaN(weightNum) ? 1.5 : weightNum,
      pricePerKg: priceNum,
      location: 'شادآباد، حجره حاج رضا',
      vendorId: 'stall_haj_reza',
      vendorName: 'حاج رضا',
      isVerified: true,
      inStock: true,
      minOrderTons: isNaN(minTonsNum) ? 2 : minTonsNum,
      image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
      description: formDesc
    });

    setIsAdding(false);
    setSuccessMsg('محصول جدید با موفقیت به انبار زنده اضافه شد.');
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  return (
    <div className="min-h-dvh bg-[#2B303A] text-[#F4F4F9] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Vendor Profile Header (Haj Reza) */}
        <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D65A31] flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-[#D65A31]/30">
              ح
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-[#D65A31]/20 text-[#D65A31] border border-[#D65A31]/30 px-2.5 py-1 rounded-full font-bold">
                  حجره‌دار برتر (پلن طلایی)
                </span>
                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> وضعیت: آنلاین در بازار
                </span>
              </div>
              <h1 className="text-2xl font-black text-white mt-1">حجره آهن‌آلات حاج رضا و پسران</h1>
              <p className="text-xs text-[#F4F4F9]/70 mt-1">
                تهران، بازار آهن شادآباد، بلوار گلستان، پلاک ۴۲ | تلفن: ۰۹۱۲۱۱۱۲۰۳۳
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdding(true)}
            className="bg-[#D65A31] hover:bg-[#c24e27] text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-[#D65A31]/30 transition-all flex items-center gap-2 text-sm"
          >
            <Plus className="w-5 h-5" />
            افزودن بار جدید به موجودی زنده
          </button>
        </div>

        {/* Success Toast Banner */}
        {successMsg && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-6 py-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-lg">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-sm font-bold">{successMsg}</span>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 shadow-xl flex items-center gap-4">
            <div className="p-4 bg-[#2B303A] rounded-xl border border-[#3A414D] text-[#D65A31]">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-[#F4F4F9]/60">کالاهای فعال در انبار</span>
              <div className="text-2xl font-black text-white mt-1">{myItems.length} ردیف بار</div>
            </div>
          </div>
          <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 shadow-xl flex items-center gap-4">
            <div className="p-4 bg-[#2B303A] rounded-xl border border-[#3A414D] text-[#D65A31]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-[#F4F4F9]/60">میانگین زمان به‌روزرسانی</span>
              <div className="text-2xl font-black text-white mt-1">زیر ۲ دقیقه</div>
            </div>
          </div>
          <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 shadow-xl flex items-center gap-4">
            <div className="p-4 bg-[#2B303A] rounded-xl border border-[#3A414D] text-[#D65A31]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-[#F4F4F9]/60">درخواست‌های لید امروز</span>
              <div className="text-2xl font-black text-[#D65A31] mt-1">{inquiries.length} انبوه‌ساز</div>
            </div>
          </div>
        </div>

        {/* Add New Item Modal / Drawer */}
        {isAdding && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#323842] border border-[#3A414D] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#3A414D] pb-4">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#D65A31]" />
                  ثبت بار جدید در حجره حاج رضا
                </h3>
                <button
                  onClick={() => setIsAdding(false)}
                  className="text-[#F4F4F9]/60 hover:text-white text-sm font-bold bg-[#2B303A] px-3 py-1.5 rounded-xl border border-[#3A414D]"
                >
                  ✕ بستن
                </button>
              </div>

              <form onSubmit={handleCreateSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">عنوان کالا / مشخصات:</label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={e => setFormTitle(e.target.value)}
                    required
                    className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">دسته‌بندی:</label>
                    <select
                      value={formCategory}
                      onChange={e => setFormCategory(e.target.value as any)}
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    >
                      <option value="rebar">میلگرد ساختمانی</option>
                      <option value="beam">تیرآهن</option>
                      <option value="sheet">ورق فلزی</option>
                      <option value="profile">قوطی و پروفیل</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">کارخانه سازنده:</label>
                    <input
                      type="text"
                      value={formFactory}
                      onChange={e => setFormFactory(e.target.value)}
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">قیمت هر کیلو (تومان):</label>
                    <input
                      type="number"
                      value={formPrice}
                      onChange={e => setFormPrice(e.target.value)}
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">حداقل سفارش (تن):</label>
                    <input
                      type="number"
                      value={formMinTons}
                      onChange={e => setFormMinTons(e.target.value)}
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">وزن شاخه (کیلو):</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formWeight}
                      onChange={e => setFormWeight(e.target.value)}
                      required
                      className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F9]/90 mb-1">توضیحات و وضعیت بار:</label>
                  <textarea
                    value={formDesc}
                    onChange={e => setFormDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-[#2B303A] border border-[#3A414D] rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D65A31]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#3A414D]">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#F4F4F9]/70 bg-[#2B303A] border border-[#3A414D] hover:bg-[#3A414D]"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#D65A31] hover:bg-[#c24e27] shadow-lg shadow-[#D65A31]/30"
                  >
                    انتشار زنده در بازارگاه
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Inventory Management Table */}
        <div className="bg-[#323842] border border-[#3A414D] rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-[#3A414D] flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-[#D65A31]" />
              مدیریت موجودی زنده و قیمت‌گذاری آنی حاج رضا
            </h3>
            <span className="text-xs text-[#F4F4F9]/60">
              ویرایش قیمت‌ها در لحظه روی تمام صفحه خریداران منعکس می‌شود
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-[#2B303A] text-xs text-[#F4F4F9]/70 border-b border-[#3A414D]">
                  <th className="p-4">مشخصات کالا</th>
                  <th className="p-4">کارخانه / استاندارد</th>
                  <th className="p-4">حداقل سفارش</th>
                  <th className="p-4">قیمت فعلی (هر کیلو)</th>
                  <th className="p-4">آخرین به‌روزرسانی</th>
                  <th className="p-4 text-center">عملیات آنی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A414D] text-sm">
                {myItems.map(item => (
                  <tr key={item.id} className="hover:bg-[#2B303A]/50 transition-colors">
                    <td className="p-4 font-bold text-white max-w-xs">
                      <div className="truncate">{item.title}</div>
                      <span className="text-xs text-[#D65A31] font-normal">{item.categoryLabel}</span>
                    </td>
                    <td className="p-4 text-xs text-[#F4F4F9]/80">
                      <div>{item.factory}</div>
                      <span className="text-[11px] text-[#F4F4F9]/50">{item.standard}</span>
                    </td>
                    <td className="p-4 text-xs text-white font-bold">
                      {item.minOrderTons} تن
                    </td>
                    <td className="p-4">
                      {editingId === item.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            defaultValue={item.pricePerKg}
                            onChange={e => setTempPrice(e.target.value)}
                            className="w-28 bg-[#2B303A] border border-[#D65A31] rounded-lg px-2.5 py-1 text-sm text-white font-bold focus:outline-none"
                            autoFocus
                          />
                          <button
                            onClick={() => handleSavePrice(item.id)}
                            className="bg-[#D65A31] text-white px-3 py-1 rounded-lg text-xs font-bold hover:bg-[#c24e27]"
                          >
                            ثبت
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-black text-[#D65A31] text-base">
                            {(item.pricePerKg ?? 0).toLocaleString('fa-IR')}
                          </span>
                          <span className="text-xs text-[#F4F4F9]/60">تومان</span>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-xs text-[#F4F4F9]/60">
                      {item.updatedAt}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        {editingId !== item.id && (
                          <button
                            onClick={() => {
                              setEditingId(item.id);
                              setTempPrice(item.pricePerKg.toString());
                            }}
                            className="bg-[#2B303A] hover:bg-[#3A414D] text-[#F4F4F9] border border-[#3A414D] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#D65A31]" />
                            ویرایش قیمت
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteItem?.(item.id)}
                          className="bg-[#2B303A] hover:bg-red-500/20 text-red-400 border border-[#3A414D] p-1.5 rounded-xl transition-all"
                          title="حذف کالا"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Inquiries Section */}
        <div className="bg-[#323842] border border-[#3A414D] rounded-2xl p-6 sm:p-8 shadow-xl space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#D65A31]" />
            آخرین استعلام‌های لید دریافتی از انبوه‌سازان (دروازه لید)
          </h3>

          {inquiries.length === 0 ? (
            <div className="text-center py-12 text-[#F4F4F9]/50 text-sm">
              هنوز استعلام جدیدی ثبت نشده است. وقتی خریداران روی دکمه دریافت شماره تماس کلیک کنند، در این بخش نمایش داده می‌شوند.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inquiries.map(inq => (
                <div key={inq.id} className="bg-[#2B303A] border border-[#3A414D] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-[#D65A31]/20 text-[#D65A31] border border-[#D65A31]/30 px-2.5 py-1 rounded-full font-bold">
                      {inq.buyerName}
                    </span>
                    <span className="text-xs text-[#F4F4F9]/60">{inq.createdAt}</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    درخواست: {inq.itemTitle}
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#F4F4F9]/80 pt-2 border-t border-[#3A414D]">
                    <span>تناژ درخواستی: <strong className="text-white">{inq.tonnage} تن</strong></span>
                    <span className="bg-[#323842] px-3 py-1 rounded-lg border border-[#3A414D] text-[#D65A31] font-bold">
                      تماس: {inq.buyerPhone}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

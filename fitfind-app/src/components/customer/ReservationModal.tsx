import React, { useState } from 'react';
import { 
  X, 
  CalendarCheck, 
  MapPin, 
  CheckCircle2, 
  QrCode, 
  Copy,
  ChevronRight
} from 'lucide-react';
import { Product, ClothingSize, Reservation } from '../../types';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

interface ReservationModalProps {
  product: Product;
  preselectedSize?: ClothingSize;
  preselectedColor?: string;
  preselectedBranchId?: string;
  onClose: () => void;
  onViewTracker: (reservationId: string) => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  product,
  preselectedSize,
  preselectedBranchId,
  onClose,
  onViewTracker
}) => {
  const { stores, createReservation } = useFitFind();
  const store = stores.find(s => s.id === product.storeId) || stores[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(() => {
    if (preselectedSize) {
      const match = product.variants.find(v => v.size === preselectedSize);
      if (match) return match.id;
    }
    return product.variants[0]?.id || '';
  });

  const [selectedBranchId, setSelectedBranchId] = useState<string>(() => {
    return preselectedBranchId || store.branches[0]?.id || '';
  });

  const [pickupDate, setPickupDate] = useState<string>('Today, Nov 16');
  const [pickupTimeSlot, setPickupTimeSlot] = useState<string>('5:00 PM - 7:00 PM');
  const [customerName, setCustomerName] = useState<string>('Karim Mostafa');
  const [customerPhone, setCustomerPhone] = useState<string>('+20 100 876 5432');
  const [customerEmail, setCustomerEmail] = useState<string>('karim.mostafa@outlook.com');

  const [createdReservation, setCreatedReservation] = useState<Reservation | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const selectedBranch = store.branches.find(b => b.id === selectedBranchId) || store.branches[0];
  const price = selectedVariant?.branchPriceEgp[selectedBranchId] || product.basePriceEgp;
  const currentStock = selectedVariant?.branchStock[selectedBranchId] || 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStock <= 0) return;

    const res = createReservation({
      product,
      variantId: selectedVariant.id,
      branchId: selectedBranch.id,
      customerName,
      customerPhone,
      customerEmail,
      pickupDate,
      pickupTimeSlot
    });

    triggerConfetti();
    setCreatedReservation(res);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Reserve & Pick Up In-Store
              </h2>
              <p className="text-xs text-slate-500">
                Hold for 24 hours with zero upfront payment
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {createdReservation ? (
            <div className="text-center py-4 space-y-5 animate-in fade-in duration-200">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Reservation Confirmed
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-2">
                  Item Reserved at {createdReservation.branchName}
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Show this digital pass to the store associate when you arrive.
                </p>
              </div>

              {/* QR Code Pass Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-sm mx-auto shadow-2xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
                  <span className="text-slate-500 font-medium">Reservation Pass</span>
                  <span className="font-mono font-bold text-indigo-600">{createdReservation.code}</span>
                </div>

                <div className="p-4 my-3 bg-white rounded-xl inline-block border border-slate-200 shadow-xs">
                  <QrCode className="w-32 h-32 text-slate-900" />
                </div>

                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => copyCode(createdReservation.code)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs text-slate-700 flex items-center gap-1.5 cursor-pointer font-semibold shadow-2xs"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isCopied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-left text-xs space-y-1.5 text-slate-700">
                  <p className="flex justify-between">
                    <span className="text-slate-400">Item:</span>
                    <strong className="text-slate-900">{createdReservation.productName} ({createdReservation.size})</strong>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Pay in Store:</span>
                    <strong className="text-slate-900">{createdReservation.priceEgp} EGP</strong>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Pickup Branch:</span>
                    <span className="text-right text-slate-800 font-medium">{createdReservation.branchName}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Slot Window:</span>
                    <strong className="text-emerald-700">{createdReservation.pickupDate} ({createdReservation.pickupTimeSlot})</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onViewTracker(createdReservation.id);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Track Reservation Status</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Product Preview Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-14 h-14 rounded-xl object-cover bg-white border border-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{product.name}</h4>
                  <p className="text-xs text-indigo-600 font-bold">{product.basePriceEgp} EGP</p>
                  <p className="text-[11px] text-slate-500">{store.name}</p>
                </div>
              </div>

              {/* 1. Branch Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Choose Pickup Branch
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {store.branches.map(branch => {
                    const isSelected = selectedBranchId === branch.id;
                    const stock = selectedVariant?.branchStock[branch.id] || 0;
                    return (
                      <div
                        key={branch.id}
                        onClick={() => setSelectedBranchId(branch.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                          isSelected
                            ? 'bg-emerald-50/60 border-emerald-600 text-slate-900 shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <MapPin className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                          <div>
                            <span className="font-bold block">{branch.name}</span>
                            <span className="text-[11px] text-slate-500">{branch.address} ({branch.distanceKm} km away)</span>
                          </div>
                        </div>

                        <div className="text-right">
                          {stock > 0 ? (
                            <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              {stock} in stock
                            </span>
                          ) : (
                            <span className="text-rose-600 font-bold text-[11px]">
                              0 available
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Variant Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Select Size
                </label>
                <div className="flex gap-2">
                  {product.variants.map(v => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                        selectedVariantId === v.id
                          ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Pickup Date & Time Window */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Pickup Date
                  </label>
                  <select
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  >
                    <option value="Today, Nov 16">Today, Nov 16</option>
                    <option value="Tomorrow, Nov 17">Tomorrow, Nov 17</option>
                    <option value="Tuesday, Nov 18">Tuesday, Nov 18</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Time Window
                  </label>
                  <select
                    value={pickupTimeSlot}
                    onChange={(e) => setPickupTimeSlot(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  >
                    <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
                    <option value="3:00 PM - 5:00 PM">3:00 PM - 5:00 PM</option>
                    <option value="5:00 PM - 7:00 PM">5:00 PM - 7:00 PM</option>
                    <option value="7:00 PM - 9:00 PM">7:00 PM - 9:00 PM</option>
                  </select>
                </div>
              </div>

              {/* 4. Customer Contact */}
              <div className="space-y-2 pt-1 text-xs">
                <label className="block font-bold text-slate-700 uppercase tracking-wider">
                  Contact Details (For Pass Confirmation)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+20 10X XXX XXXX"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={currentStock <= 0}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all ${
                    currentStock > 0
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>
                    {currentStock > 0 
                      ? `Confirm Free Hold (${price} EGP on Collection)` 
                      : 'Out of Stock at Selected Branch'}
                  </span>
                </button>
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  No credit card required. Items are held for 24 hours.
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

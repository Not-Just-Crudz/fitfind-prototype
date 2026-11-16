import React from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  CalendarCheck, 
  ShoppingBag
} from 'lucide-react';
import { Product } from '../../types';
import { useFitFind } from '../../context/FitFindContext';

interface StoreComparisonModalProps {
  product: Product;
  onClose: () => void;
  onSelectForReserve: (product: Product, branchId: string) => void;
  onSelectForOrder: (product: Product, branchId: string) => void;
}

export const StoreComparisonModal: React.FC<StoreComparisonModalProps> = ({
  product,
  onClose,
  onSelectForReserve,
  onSelectForOrder
}) => {
  const { stores, customerNeighborhood } = useFitFind();

  const store = stores.find(s => s.id === product.storeId) || stores[0];
  const branches = store.branches;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-white flex-shrink-0">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Multi-Branch Availability Matrix
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Compare Branches for {product.name}
              </h2>
              <p className="text-xs text-slate-500">
                Sorted by distance from your location in <strong className="text-slate-800">{customerNeighborhood}</strong>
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

        {/* Comparison Matrix Table */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {branches.map(branch => {
              const branchTotalStock = product.variants.reduce((acc, v) => acc + (v.branchStock[branch.id] || 0), 0);
              const branchPrice = product.variants[0]?.branchPriceEgp[branch.id] || product.basePriceEgp;
              const isBestDistance = branch.distanceKm <= 3.5;

              return (
                <div
                  key={branch.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                    isBestDistance 
                      ? 'bg-indigo-50/30 border-indigo-300 shadow-xs' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Badge & Branch Header */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">
                          {branch.name}
                        </h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                          <span>{branch.neighborhood}</span>
                          <span className="font-bold text-slate-800">({branch.distanceKm} km away)</span>
                        </p>
                      </div>

                      {isBestDistance && (
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold whitespace-nowrap">
                          Nearest
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-500 leading-snug mb-3">
                      {branch.address}
                    </p>

                    {/* Stock & Price */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-3 space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Branch Price:</span>
                        <span className="text-sm font-black text-slate-950">{branchPrice} EGP</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Total In Stock:</span>
                        {branchTotalStock > 5 ? (
                          <span className="font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            {branchTotalStock} Units Available
                          </span>
                        ) : branchTotalStock > 0 ? (
                          <span className="font-bold text-amber-700 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            Low ({branchTotalStock} left)
                          </span>
                        ) : (
                          <span className="font-bold text-rose-600 flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" />
                            Out of Stock
                          </span>
                        )}
                      </div>

                      {/* Variant breakdown chips */}
                      <div className="pt-2 border-t border-slate-200 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] text-slate-400 font-medium">By Size:</span>
                        {product.variants.map(v => {
                          const stock = v.branchStock[branch.id] || 0;
                          return (
                            <span 
                              key={v.id} 
                              className={`text-[10px] px-1.5 py-0.5 rounded border font-mono ${
                                stock > 0 ? 'bg-white text-slate-800 border-slate-300 font-bold' : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                              }`}
                            >
                              {v.size}: {stock}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Logistics Capabilities */}
                    <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Pickup: <strong>Ready in ~{branch.pickupReadyMins} mins</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-indigo-600" />
                        {branch.deliveryAvailable ? (
                          <span>Delivery: <strong>{branch.deliveryFeeEgp} EGP</strong> (~{branch.estimatedDeliveryMins} mins)</span>
                        ) : (
                          <span className="text-slate-400">Delivery not serviced</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectForReserve(product, branch.id)}
                      disabled={branchTotalStock === 0}
                      className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                        branchTotalStock > 0 
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs' 
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      <span>Reserve</span>
                    </button>

                    <button
                      onClick={() => onSelectForOrder(product, branch.id)}
                      disabled={branchTotalStock === 0 || !branch.deliveryAvailable}
                      className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                        branchTotalStock > 0 && branch.deliveryAvailable
                          ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

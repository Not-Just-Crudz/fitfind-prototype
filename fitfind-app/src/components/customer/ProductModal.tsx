import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  MapPin, 
  CheckCircle2, 
  CalendarCheck, 
  ShoppingBag, 
  Star 
} from 'lucide-react';
import { Product, ClothingSize } from '../../types';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onOpenTryOn: (product: Product) => void;
  onOpenCompare: (product: Product) => void;
  onOpenReserve: (product: Product, size: ClothingSize, color: string, branchId: string) => void;
  onOpenCheckout: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onOpenTryOn,
  onOpenCompare,
  onOpenReserve
}) => {
  const { stores, addToCart } = useFitFind();
  const store = stores.find(s => s.id === product.storeId) || stores[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0]?.id || '');
  const [selectedBranchId, setSelectedBranchId] = useState<string>(store.branches[0]?.id || '');
  const [addedToast, setAddedToast] = useState(false);

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const selectedBranch = store.branches.find(b => b.id === selectedBranchId) || store.branches[0];
  const stockAtBranch = selectedVariant?.branchStock[selectedBranchId] || 0;
  const price = selectedVariant?.branchPriceEgp[selectedBranchId] || product.basePriceEgp;

  const handleAddToCart = () => {
    if (stockAtBranch <= 0) return;
    addToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      variantId: selectedVariant.id,
      size: selectedVariant.size,
      colorName: selectedVariant.colorName,
      priceEgp: price,
      quantity: 1,
      branchId: selectedBranch.id,
      branchName: selectedBranch.name
    });

    triggerConfetti();
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{product.brand}</span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-indigo-600 font-bold capitalize">{product.category}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Image Gallery */}
          <div className="md:col-span-6 p-6 bg-slate-50 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm group">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
              />
              <button
                onClick={() => onOpenTryOn(product)}
                className="absolute bottom-4 left-4 right-4 py-3 rounded-xl bg-white/95 hover:bg-white text-slate-900 font-bold text-xs flex items-center justify-center gap-2 shadow-md border border-slate-200 backdrop-blur-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Launch Virtual Try-On Studio</span>
              </button>
            </div>
          </div>

          {/* Details & Branch Selection */}
          <div className="md:col-span-6 p-6 flex flex-col justify-between bg-white overflow-y-auto text-xs">
            <div className="space-y-4">
              
              <div>
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <span className="text-slate-700 font-semibold">{product.storeName}</span>
                  <span>•</span>
                  <div className="flex items-center text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-current mr-1" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400 font-normal ml-1">({product.reviewCount})</span>
                  </div>
                </div>

                <h2 className="text-xl font-black text-slate-950 leading-tight">
                  {product.name}
                </h2>

                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-black text-slate-950">{price}</span>
                  <span className="text-sm font-bold text-indigo-600">EGP</span>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed text-xs">
                {product.description}
              </p>

              {/* Size Selector */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Size
                </label>
                <div className="flex gap-2">
                  {product.variants.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                        selectedVariantId === v.id
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Branch Stock Selector */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wider">
                    Store Branch Availability
                  </label>
                  <button
                    onClick={() => onOpenCompare(product)}
                    className="text-indigo-600 hover:text-indigo-700 font-bold cursor-pointer"
                  >
                    Compare All 4
                  </button>
                </div>

                <div className="space-y-1.5">
                  {store.branches.map(branch => {
                    const isSelected = selectedBranchId === branch.id;
                    const stock = selectedVariant?.branchStock[branch.id] || 0;
                    return (
                      <div
                        key={branch.id}
                        onClick={() => setSelectedBranchId(branch.id)}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-indigo-50/50 border-indigo-600 text-slate-900'
                            : 'bg-slate-50/60 border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <div>
                            <span className="font-bold text-slate-900 block">{branch.name}</span>
                            <span className="text-[10px] text-slate-500">{branch.distanceKm} km away</span>
                          </div>
                        </div>

                        <div>
                          {stock > 0 ? (
                            <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              {stock} in stock
                            </span>
                          ) : (
                            <span className="text-rose-600 font-semibold text-[11px]">
                              Out of stock
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {addedToast && (
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-center font-bold animate-in fade-in">
                  ✓ Added to your Bag!
                </div>
              )}

            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100 space-y-2 mt-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onOpenReserve(product, selectedVariant.size, selectedVariant.colorName, selectedBranch.id)}
                  disabled={stockAtBranch <= 0}
                  className={`py-3 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    stockAtBranch > 0 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs' 
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Reserve & Pick Up</span>
                </button>

                <button
                  onClick={handleAddToCart}
                  disabled={stockAtBranch <= 0}
                  className={`py-3 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    stockAtBranch > 0 
                      ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs' 
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag / Deliver</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

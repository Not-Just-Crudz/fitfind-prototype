import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ChevronRight, 
  Building,
  RotateCcw
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { Product } from '../../types';

interface CustomerCatalogProps {
  onSelectProduct: (product: Product) => void;
  onOpenTryOn: (product: Product) => void;
  onOpenCompare: (product: Product) => void;
  onQuickReserve: (product: Product) => void;
}

export const CustomerCatalog: React.FC<CustomerCatalogProps> = ({
  onSelectProduct,
  onOpenTryOn,
  onOpenCompare,
  onQuickReserve,
}) => {
  const { 
    products, 
    stores, 
    customerNeighborhood, 
    recordSearchQuery 
  } = useFitFind();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1200);
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(20);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      recordSearchQuery(searchQuery.trim(), selectedCategory, selectedSize);
    }
  };

  const getNearestBranchInfo = (product: Product) => {
    const store = stores.find(s => s.id === product.storeId);
    if (!store || store.branches.length === 0) return null;

    const sortedBranches = [...store.branches].sort((a, b) => a.distanceKm - b.distanceKm);
    const nearest = sortedBranches[0];

    const totalBranchStock = product.variants.reduce((acc, v) => {
      return acc + (v.branchStock[nearest.id] || 0);
    }, 0);

    return {
      branch: nearest,
      stock: totalBranchStock
    };
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBrand = product.brand.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesTag = product.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesName && !matchesBrand && !matchesDesc && !matchesTag) {
          return false;
        }
      }

      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (selectedSize !== 'all') {
        const hasSize = product.variants.some(v => v.size === selectedSize);
        if (!hasSize) return false;
      }

      if (product.basePriceEgp > maxPrice) {
        return false;
      }

      const branchInfo = getNearestBranchInfo(product);
      if (branchInfo && branchInfo.branch.distanceKm > maxDistanceKm) {
        return false;
      }

      if (inStockOnly) {
        const hasAnyStock = product.variants.some(v => 
          Object.values(v.branchStock).some(qty => qty > 0)
        );
        if (!hasAnyStock) return false;
      }

      return true;
    });
  }, [products, searchQuery, selectedCategory, selectedSize, maxPrice, maxDistanceKm, inStockOnly, stores]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-900">
      
      {/* Header bar with location context */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <span>Discover Local Fashion</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
              Live Store Stock
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-indigo-600" />
            Showing items in physical branches near <strong className="text-slate-900 font-semibold">{customerNeighborhood}, Cairo</strong>
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hoodies, t-shirts, sneakers, brands..."
            className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-indigo-500 shadow-2xs transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {/* Categories Horizontal Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none text-xs font-semibold">
        {[
          { id: 'all', label: 'All Items' },
          { id: 'hoodies', label: '🧥 Hoodies' },
          { id: 't-shirts', label: '👕 T-Shirts' },
          { id: 'pants', label: '👖 Pants' },
          { id: 'jackets', label: '🧥 Jackets' },
          { id: 'shoes', label: '👟 Shoes' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              if (cat.id !== 'all') recordSearchQuery(cat.label, cat.id);
            }}
            className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-slate-900 text-white shadow-xs font-bold'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}

        <button
          onClick={() => setShowFiltersMobile(!showFiltersMobile)}
          className="ml-auto px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center gap-1.5 text-xs font-semibold cursor-pointer shadow-2xs"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
          <span>Filters</span>
        </button>
      </div>

      {/* Advanced Filter Bar */}
      {showFiltersMobile && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-150 text-xs shadow-xs">
          {/* Size Filter */}
          <div>
            <label className="block text-slate-700 font-bold mb-1.5">Size Filter</label>
            <div className="flex gap-1.5 flex-wrap">
              {['all', 'S', 'M', 'L', 'XL'].map(sz => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2.5 py-1 rounded-lg font-medium border cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {sz === 'all' ? 'All' : sz}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div>
            <div className="flex justify-between text-slate-700 font-bold mb-1.5">
              <span>Max Price</span>
              <span className="text-indigo-600">{maxPrice} EGP</span>
            </div>
            <input
              type="range"
              min={300}
              max={1500}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
          </div>

          {/* Distance Filter */}
          <div>
            <div className="flex justify-between text-slate-700 font-bold mb-1.5">
              <span>Radius (km)</span>
              <span className="text-slate-900">{maxDistanceKm} km</span>
            </div>
            <input
              type="range"
              min={2}
              max={25}
              step={1}
              value={maxDistanceKm}
              onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
          </div>

          {/* Availability Toggles */}
          <div className="flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-slate-900 bg-white border-slate-300 focus:ring-0"
              />
              <span>In-Stock Only</span>
            </label>
          </div>
        </div>
      )}

      {/* Results Count & Active Chips */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
        <span>Found <strong className="text-slate-900">{filteredProducts.length}</strong> matching products near you</span>
        {(searchQuery || selectedCategory !== 'all' || selectedSize !== 'all' || inStockOnly) && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedSize('all');
              setInStockOnly(false);
              setMaxPrice(1200);
            }}
            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 cursor-pointer font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 my-8 shadow-2xs">
          <p className="text-base font-bold text-slate-900 mb-1">No matching products found</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-5">
            We couldn't find items matching your filters. Our AI Unmet Demand engine has recorded your search to notify local retailers to stock this!
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedSize('all');
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => {
            const branchInfo = getNearestBranchInfo(product);
            const totalStock = product.variants.reduce((acc, v) => {
              return acc + Object.values(v.branchStock).reduce((sum, qty) => sum + qty, 0);
            }, 0);

            const isLowStock = totalStock > 0 && totalStock <= 3;
            const isOutOfStock = totalStock === 0;

            return (
              <div 
                key={product.id}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all duration-200 overflow-hidden flex flex-col shadow-xs hover:shadow-md"
              >
                {/* Product Image & Badges */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                  />

                  {/* Brand Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-md border border-slate-200 text-[11px] font-bold text-slate-800 shadow-xs">
                    {product.brand}
                  </div>

                  {/* Stock Status Badge */}
                  <div className="absolute top-3 right-3">
                    {isOutOfStock ? (
                      <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-rose-200 shadow-2xs">
                        <XCircle className="w-3 h-3 text-rose-500" />
                        Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-amber-200 shadow-2xs">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        Only {totalStock} Left
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-emerald-200 shadow-2xs">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        In Stock ({totalStock})
                      </span>
                    )}
                  </div>

                  {/* Fast Action: AI Virtual Try-On */}
                  <button
                    onClick={() => onOpenTryOn(product)}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-xs font-bold backdrop-blur-md flex items-center gap-1.5 shadow-sm border border-slate-200 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Try On (AI)</span>
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Store & Branch context */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span className="font-semibold text-slate-700 truncate max-w-[170px]">
                        {product.storeName}
                      </span>
                      {branchInfo && (
                        <span className="flex items-center gap-1 text-slate-500 font-medium text-[11px]">
                          <MapPin className="w-3 h-3 text-indigo-600" />
                          {branchInfo.branch.neighborhood} ({branchInfo.branch.distanceKm} km)
                        </span>
                      )}
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => onSelectProduct(product)}
                      className="font-bold text-slate-900 text-sm leading-snug line-clamp-1 hover:text-indigo-600 transition-colors cursor-pointer mb-2"
                    >
                      {product.name}
                    </h3>

                    {/* Available Sizes preview */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="text-[11px] text-slate-400">Sizes:</span>
                      <div className="flex gap-1">
                        {product.variants.map(v => (
                          <span
                            key={v.id}
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                              (v.branchStock[branchInfo?.branch.id || ''] || 0) > 0
                                ? 'bg-slate-50 text-slate-700 border-slate-200 font-semibold'
                                : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                            }`}
                          >
                            {v.size}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price & Delivery Badges */}
                    <div className="flex items-baseline justify-between pt-2 border-t border-slate-100 mb-4">
                      <div>
                        <span className="text-xl font-black text-slate-950">
                          {product.basePriceEgp}
                        </span>
                        <span className="text-xs font-bold text-slate-500 ml-1">EGP</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                        <span className="flex items-center gap-1 text-emerald-700">
                          <Clock className="w-3 h-3" />
                          ~45m
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-slate-600">
                          <Truck className="w-3 h-3" />
                          Delivery
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => onOpenCompare(product)}
                      className="w-full py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Building className="w-3.5 h-3.5 text-slate-600" />
                      <span>Compare</span>
                    </button>

                    <button
                      onClick={() => onQuickReserve(product)}
                      className="w-full py-2 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Reserve / Buy</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

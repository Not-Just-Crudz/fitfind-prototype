import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Minus, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Building, 
  Layers, 
  Filter,
  ArrowUpDown,
  Download,
  Package
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { Product, Branch } from '../../types';

export const InventoryManager: React.FC = () => {
  const { products, stores, updateProductStock } = useFitFind();
  const store = stores[0]; // Urban Cairo Apparel
  const branches = store.branches;

  const [selectedBranchId, setSelectedBranchId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');

  const filteredProducts = products.filter(p => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* Top Filter and Actions Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product title, SKU, or tag..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Branch Filter dropdown */}
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <Building className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-slate-500 font-medium">Branch:</span>
            <select
              value={selectedBranchId}
              onChange={(e) => setSelectedBranchId(e.target.value)}
              className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all">All 4 Cairo Branches</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.neighborhood})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setStockFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                stockFilter === 'all' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All SKUs
            </button>
            <button
              onClick={() => setStockFilter('low')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                stockFilter === 'low' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Low Stock
            </button>
            <button
              onClick={() => setStockFilter('out')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                stockFilter === 'out' ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Stockout (0)
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Garment & Category</th>
                <th className="py-3.5 px-4">SKU Code</th>
                <th className="py-3.5 px-4">Size & Color</th>
                <th className="py-3.5 px-4">Branch Stock Allocation</th>
                <th className="py-3.5 px-4 text-center">Fast Adjust</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.flatMap(product => 
                product.variants.map(variant => {
                  const activeBranches = selectedBranchId === 'all' 
                    ? branches 
                    : branches.filter(b => b.id === selectedBranchId);

                  const totalCurrentStock = activeBranches.reduce((sum, b) => {
                    return sum + (variant.branchStock[b.id] || 0);
                  }, 0);

                  if (stockFilter === 'low' && (totalCurrentStock === 0 || totalCurrentStock > 4)) return null;
                  if (stockFilter === 'out' && totalCurrentStock > 0) return null;

                  return (
                    <tr key={variant.id} className="hover:bg-indigo-50/30 transition-colors">
                      {/* Product */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-11 h-11 rounded-xl object-cover bg-slate-100 border border-slate-200 flex-shrink-0"
                          />
                          <div>
                            <span className="font-bold text-slate-900 text-xs block">{product.name}</span>
                            <span className="text-[11px] text-slate-500 font-medium">
                              {product.category} • <strong className="text-indigo-600">{product.basePriceEgp} EGP</strong>
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="py-3.5 px-4 font-mono text-slate-600 text-xs">
                        {variant.sku}
                      </td>

                      {/* Size & Color */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-mono font-bold text-[11px] border border-slate-200">
                            {variant.size}
                          </span>
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-inner"
                            style={{ backgroundColor: variant.colorHex }}
                            title={variant.colorName}
                          />
                          <span className="text-slate-700 font-medium text-xs">{variant.colorName}</span>
                        </div>
                      </td>

                      {/* Branch Stock Breakdown */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          {activeBranches.map(branch => {
                            const stock = variant.branchStock[branch.id] || 0;
                            return (
                              <div 
                                key={branch.id} 
                                className={`px-2 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 ${
                                  stock === 0 
                                    ? 'bg-rose-50 border-rose-200 text-rose-700' 
                                    : stock <= 2 
                                    ? 'bg-amber-50 border-amber-200 text-amber-700' 
                                    : 'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                              >
                                <span className="text-slate-500 font-normal">{branch.neighborhood.substring(0, 4)}:</span>
                                <strong className="font-bold">{stock}</strong>
                              </div>
                            );
                          })}
                        </div>
                      </td>

                      {/* Fast Adjust Buttons */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1">
                          <button
                            onClick={() => {
                              const targetBranch = selectedBranchId === 'all' ? branches[0].id : selectedBranchId;
                              updateProductStock(product.id, variant.id, targetBranch, -1);
                            }}
                            className="p-1 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shadow-none hover:shadow-sm"
                            title="Decrement stock (-1)"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-mono font-bold text-slate-900 text-xs">
                            {totalCurrentStock}
                          </span>
                          <button
                            onClick={() => {
                              const targetBranch = selectedBranchId === 'all' ? branches[0].id : selectedBranchId;
                              updateProductStock(product.id, variant.id, targetBranch, 5);
                            }}
                            className="p-1 rounded-lg hover:bg-white text-emerald-600 transition-colors cursor-pointer shadow-none hover:shadow-sm"
                            title="Restock (+5)"
                          >
                            <Plus className="w-3 h-3 text-emerald-600 font-bold" />
                          </button>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-right">
                        {totalCurrentStock === 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-bold text-[10px]">
                            <XCircle className="w-3 h-3 text-rose-500" />
                            Stockout
                          </span>
                        ) : totalCurrentStock <= 3 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-bold text-[10px]">
                            <AlertTriangle className="w-3 h-3 text-amber-500" />
                            Low ({totalCurrentStock})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                            In Stock ({totalCurrentStock})
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

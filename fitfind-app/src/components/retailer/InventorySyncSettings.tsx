import React, { useState } from 'react';
import { 
  Layers, 
  CheckCircle2, 
  RotateCw, 
  Upload, 
  FileSpreadsheet, 
  Database,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';
import { Product } from '../../types';

export const InventorySyncSettings: React.FC = () => {
  const { stores, syncPosErp, importCsvProducts } = useFitFind();
  const store = stores[0];
  const integration = store.inventoryIntegration;

  const [isSyncing, setIsSyncing] = useState(false);
  const [csvUploadSuccess, setCsvUploadSuccess] = useState<string | null>(null);

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      syncPosErp();
      setIsSyncing(false);
      triggerConfetti();
    }, 1200);
  };

  // Simulate CSV ingestion
  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newItems: Product[] = [
        {
          id: `prod-csv-${Date.now()}-1`,
          storeId: store.id,
          storeName: store.name,
          storeLogo: store.logo,
          name: 'Heavyweight Waffle Knit Thermal Longsleeve',
          category: 't-shirts',
          brand: 'Urban Cairo Tech',
          description: 'Imported via CSV catalog sync. Breathable 350 GSM thermal cotton weave.',
          basePriceEgp: 480,
          rating: 4.8,
          reviewCount: 14,
          imageUrl: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
          garmentType: 'top',
          tags: ['CSV Import', 'Thermal', 'Winter'],
          viewsCount: 88,
          tryOnCount: 12,
          variants: [
            {
              id: `var-csv-${Date.now()}-m`,
              productId: `prod-csv-${Date.now()}-1`,
              size: 'M',
              colorName: 'Charcoal Grey',
              colorHex: '#374151',
              sku: 'UC-THM-CHR-M',
              branchStock: {
                'branch-nasr-city': 14,
                'branch-new-cairo': 9,
                'branch-maadi': 6,
                'branch-zamalek': 4
              },
              branchPriceEgp: {
                'branch-nasr-city': 480,
                'branch-new-cairo': 480,
                'branch-maadi': 480,
                'branch-zamalek': 500
              }
            }
          ]
        }
      ];

      importCsvProducts(newItems);
      triggerConfetti();
      setCsvUploadSuccess(`✓ Parsed "${file.name}": 1 product, 1 variant, and 33 units mapped to 4 branches successfully!`);
      setTimeout(() => setCsvUploadSuccess(null), 6000);
    }
  };

  return (
    <div className="space-y-5 text-slate-800 max-w-4xl">
      
      {/* Integration Status Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">{integration.systemName}</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Healthy
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Mode: <strong className="text-slate-800">{integration.syncMode}</strong> • Last Sync: {integration.lastSyncAt}
              </p>
            </div>
          </div>

          <button
            onClick={handleManualSync}
            disabled={isSyncing}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing POS...' : 'Trigger Sync Now'}</span>
          </button>
        </div>

        {/* Sync Pipeline Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 font-medium">Products Catalog</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-extrabold text-slate-900 text-base">148 SKUs</p>
            <span className="text-[11px] text-slate-500">100% matched to FitFind schema</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 font-medium">Branch Stock Mappings</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-extrabold text-slate-900 text-base">4 Branches</p>
            <span className="text-[11px] text-slate-500">Nasr City, New Cairo, Maadi, Zamalek</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 font-medium">Webhook Latency</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-extrabold text-slate-900 text-base">~120 ms</p>
            <span className="text-[11px] text-slate-500">Real-time inventory decrement</span>
          </div>
        </div>
      </div>

      {/* CSV Fallback Upload Section */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Manual CSV Catalog Ingest (Fallback Mode)</h3>
            <p className="text-xs text-slate-500">
              For retailers without direct POS webhooks: upload a CSV containing variants, branches, and quantities.
            </p>
          </div>
        </div>

        {csvUploadSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold animate-in fade-in">
            {csvUploadSuccess}
          </div>
        )}

        <label className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-slate-300 hover:border-indigo-500 bg-slate-50 hover:bg-indigo-50/30 transition-all cursor-pointer group">
          <Upload className="w-8 h-8 text-slate-400 group-hover:text-indigo-600 transition-colors mb-2" />
          <span className="text-xs font-bold text-slate-800">Drop your inventory CSV here or click to browse</span>
          <span className="text-[11px] text-slate-500 mt-1">Supports UTF-8 CSV: SKU, Title, Category, Color, Size, Branch, Price, Quantity</span>
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={handleCsvUpload}
            className="hidden"
          />
        </label>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <span>
            FitFind automatically verifies that branch IDs match physical locations to ensure size L at Nasr City never accidentally overwrites size M at Maadi.
          </span>
        </div>
      </div>

    </div>
  );
};

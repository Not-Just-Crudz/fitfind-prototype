import React, { useState } from 'react';
import { FitFindProvider, useFitFind } from './context/FitFindContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CustomerCatalog } from './components/customer/CustomerCatalog';
import { ProductModal } from './components/customer/ProductModal';
import { VirtualTryOnStudio } from './components/customer/VirtualTryOnStudio';
import { StoreComparisonModal } from './components/customer/StoreComparisonModal';
import { ReservationModal } from './components/customer/ReservationModal';
import { CheckoutModal } from './components/customer/CheckoutModal';
import { OrderTrackerModal } from './components/customer/OrderTrackerModal';
import { RetailerDashboard } from './components/retailer/RetailerDashboard';
import { DemoRequestModal } from './components/retailer/DemoRequestModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Product, ClothingSize } from './types';
import { Sparkles, X } from 'lucide-react';

const MainApp: React.FC = () => {
  const { 
    persona, 
    setPersona,
    selectedProductForModal,
    setSelectedProductForModal,
    selectedTryOnProduct,
    setSelectedTryOnProduct,
    isCartOpen,
    setIsCartOpen,
    activeTracker,
    setActiveTracker
  } = useFitFind();

  // Modal states
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedCompareProduct, setSelectedCompareProduct] = useState<Product | null>(null);
  const [reservationParams, setReservationParams] = useState<{
    product: Product;
    size?: ClothingSize;
    color?: string;
    branchId?: string;
  } | null>(null);

  const [showHackathonGuide, setShowHackathonGuide] = useState(true);

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 flex flex-col font-sans selection:bg-slate-900 selection:text-white">
      
      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Area based on Active Persona */}
      <main className="flex-1 flex flex-col">
        {persona === 'landing' && (
          <LandingPage onRequestDemo={() => setIsDemoModalOpen(true)} />
        )}

        {persona === 'customer' && (
          <CustomerCatalog
            onSelectProduct={(p) => setSelectedProductForModal(p)}
            onOpenTryOn={(p) => setSelectedTryOnProduct(p)}
            onOpenCompare={(p) => setSelectedCompareProduct(p)}
            onQuickReserve={(p) => setReservationParams({ product: p })}
          />
        )}

        {persona === 'retailer' && (
          <RetailerDashboard />
        )}

        {persona === 'admin' && (
          <AdminDashboard />
        )}
      </main>

      {/* Product Details Modal */}
      {selectedProductForModal && (
        <ProductModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
          onOpenTryOn={(p) => {
            setSelectedProductForModal(null);
            setSelectedTryOnProduct(p);
          }}
          onOpenCompare={(p) => {
            setSelectedProductForModal(null);
            setSelectedCompareProduct(p);
          }}
          onOpenReserve={(p, size, color, branchId) => {
            setSelectedProductForModal(null);
            setReservationParams({ product: p, size, color, branchId });
          }}
          onOpenCheckout={() => {
            setSelectedProductForModal(null);
            setIsCartOpen(true);
          }}
        />
      )}

      {/* Virtual Try-On Studio Modal */}
      {selectedTryOnProduct && (
        <VirtualTryOnStudio
          product={selectedTryOnProduct}
          onClose={() => setSelectedTryOnProduct(null)}
          onProceedToReserve={(p, size, color) => {
            setSelectedTryOnProduct(null);
            setReservationParams({ product: p, size, color });
          }}
          onProceedToOrder={() => {
            setSelectedTryOnProduct(null);
            setIsCartOpen(true);
          }}
        />
      )}

      {/* Store & Branch Comparison Modal */}
      {selectedCompareProduct && (
        <StoreComparisonModal
          product={selectedCompareProduct}
          onClose={() => setSelectedCompareProduct(null)}
          onSelectForReserve={(p, branchId) => {
            setSelectedCompareProduct(null);
            setReservationParams({ product: p, branchId });
          }}
          onSelectForOrder={() => {
            setSelectedCompareProduct(null);
            setIsCartOpen(true);
          }}
        />
      )}

      {/* Reserve & Pick Up Modal */}
      {reservationParams && (
        <ReservationModal
          product={reservationParams.product}
          preselectedSize={reservationParams.size}
          preselectedColor={reservationParams.color}
          preselectedBranchId={reservationParams.branchId}
          onClose={() => setReservationParams(null)}
          onViewTracker={(id) => setActiveTracker({ type: 'reservation', id })}
        />
      )}

      {/* Order & Deliver Checkout Modal */}
      {isCartOpen && (
        <CheckoutModal
          onClose={() => setIsCartOpen(false)}
          onViewTracker={(id) => setActiveTracker({ type: 'order', id })}
        />
      )}

      {/* Live Order & Reservation Status Tracker */}
      {activeTracker && (
        <OrderTrackerModal
          trackerData={activeTracker}
          onClose={() => setActiveTracker(null)}
        />
      )}

      {/* Retailer Demo Request Modal */}
      {isDemoModalOpen && (
        <DemoRequestModal onClose={() => setIsDemoModalOpen(false)} />
      )}

      {/* Floating Interactive Guide for Hackathon Judges & Evaluators */}
      {showHackathonGuide && (
        <aside aria-label="Hackathon Demo Guide" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 p-4 rounded-2xl bg-white/95 border border-slate-200 shadow-xl backdrop-blur-md animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="font-bold text-xs text-slate-900">FitFind Hackathon Demo Guide</span>
            </div>
            <button
              onClick={() => setShowHackathonGuide(false)}
              className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-2.5 space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
            <p>
              1. <strong>Customer Shop:</strong> Try out the <em>AI Virtual Try-On Studio</em> or <em>Reserve & Pick Up</em> with QR code.
            </p>
            <p>
              2. <strong>Retailer Dashboard:</strong> Switch personas at the top to inspect live <em>Unmet Demand Radar</em> & <em>Multi-Branch Stock Editor</em>.
            </p>
            <p>
              3. <strong>Admin Panel:</strong> Review & approve pending retailer demo applications and issue owner tokens.
            </p>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span className="text-slate-400 font-mono">Cairo Hackathon 2026</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setPersona('customer')}
                className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold cursor-pointer"
              >
                Customer
              </button>
              <button
                onClick={() => setPersona('retailer')}
                className="px-2 py-0.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold cursor-pointer"
              >
                Retailer
              </button>
              <button
                onClick={() => setPersona('admin')}
                className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Minimal Footer */}
      {persona !== 'retailer' && (
        <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 bg-white">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© 2026 FitFind Inc. — AI-Powered Local Fashion Marketplace for Cairo & Giza.</p>
            <div className="flex items-center gap-4 text-slate-500 text-xs font-medium">
              <span>Branch-level POS Sync</span>
              <span>•</span>
              <span>Neural Fabric Draping</span>
              <span>•</span>
              <span>Unmet Demand Radar</span>
            </div>
          </div>
        </footer>
      )}

    </div>
  );
};

export function App() {
  return (
    <FitFindProvider>
      <MainApp />
    </FitFindProvider>
  );
}

export default App;

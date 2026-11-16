import React, { useState } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Store, 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Cpu, 
  Layers, 
  Building2,
  PackageCheck
} from 'lucide-react';
import { useFitFind } from '../context/FitFindContext';

export const LandingPage: React.FC<{ onRequestDemo: () => void }> = ({ onRequestDemo }) => {
  const { setPersona, setSelectedTryOnProduct, products } = useFitFind();
  const [activeTab, setActiveTab] = useState<'customer' | 'retailer'>('customer');

  const previewProduct = products[0];

  return (
    <div className="min-h-screen text-slate-900 bg-[#fafafa] pb-24 selection:bg-slate-900 selection:text-white">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI-Powered Local Fashion Marketplace for Cairo</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight max-w-4xl mx-auto leading-[1.08] mb-6 text-slate-950">
            Discover Fashion in Nearby Stores.{' '}
            <span className="text-slate-500 font-normal">
              Before You Walk In.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Browse live branch stock across Cairo, virtually try on outfits with AI, 
            and choose between <strong className="text-slate-900 font-bold">1-hour dressing room pickup</strong> or <strong className="text-slate-900 font-bold">same-day doorstep delivery</strong>.
          </p>

          {/* Dual Main CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto mb-14">
            <button
              onClick={() => setPersona('customer')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Local Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onRequestDemo}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs"
            >
              <Store className="w-4 h-4 text-indigo-600" />
              <span>Retailer Demo Access</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-200/80">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">45 min</div>
              <div className="text-xs text-slate-500 mt-1">Average Ready-for-Pickup</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600">100% Real</div>
              <div className="text-xs text-slate-500 mt-1">Branch-Level Stock Verification</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">AI Try-On</div>
              <div className="text-xs text-slate-500 mt-1">Neural Silhouette Alignment</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">0% Waste</div>
              <div className="text-xs text-slate-500 mt-1">Unmet Demand Intelligence</div>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Flow Switcher: Customer Experience vs Retailer Platform */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mb-3">
            Two Connected Journeys, One Unified System
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            Experience how FitFind bridges the gap between hyper-local physical clothing stores and online shopping.
          </p>

          <div className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-xl mt-6">
            <button
              onClick={() => setActiveTab('customer')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'customer' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-indigo-600" />
              <span>Customer Experience</span>
            </button>
            <button
              onClick={() => setActiveTab('retailer')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'retailer' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Store className="w-3.5 h-3.5 text-indigo-600" />
              <span>Retailer Ecosystem</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Customer Flow */}
        {activeTab === 'customer' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>Discover & Compare</span>
                <MapPin className="w-4 h-4 text-indigo-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Search nearby stores in Nasr City, Maadi, or New Cairo. Compare live prices and inventory at branch level before leaving your house.
              </p>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Real-time stock quantities by size & color</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Distance & pickup readiness estimate</span>
                </li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>AI Virtual Try-On</span>
                <Sparkles className="w-4 h-4 text-indigo-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Preview how that heavyweight hoodie drapes on your body type. Upload a snapshot or pick a model to preview fabric drape instantly.
              </p>
              <button
                onClick={() => {
                  setSelectedTryOnProduct(previewProduct);
                  setPersona('customer');
                }}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>Launch Try-On Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>Two Purchase Modes</span>
                <PackageCheck className="w-4 h-4 text-emerald-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                <strong>Reserve & Pick Up:</strong> Get a 24h QR hold to try in-store with zero lines.<br />
                <strong>Order & Deliver:</strong> Same-day local courier with Cash on Delivery support.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-700 font-bold">QR Pickup</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-700 font-bold">COD Delivery</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Retailer Flow */}
        {activeTab === 'retailer' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>Request & Onboard</span>
                <Building2 className="w-4 h-4 text-indigo-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Submit your business details. FitFind Admin verifies and provisions your store organization and issues your owner invite token.
              </p>
              <button
                onClick={onRequestDemo}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>Zero Double-Entry Sync</span>
                <Layers className="w-4 h-4 text-indigo-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Connect your existing POS/ERP (Odoo, Shopify POS) via real-time webhooks, or drop in a CSV catalog. Branch-level inventory stays perfectly in sync.
              </p>
              <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                Webhook + CSV Ready
              </span>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1.5 flex items-center gap-2">
                <span>Unmet Demand AI Radar</span>
                <TrendingUp className="w-4 h-4 text-purple-600" />
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Know what shoppers are searching for that you don't have in stock. Get actionable restock alerts with quantified lost revenue projections.
              </p>
              <button
                onClick={() => setPersona('retailer')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View Retailer Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Featured AI Try-On Interactive Teaser */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-4">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" />
                <span>Computer Vision & Neural Draping</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-3">
                Visual Try-On Preview Before You Step Foot In-Store
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                Say goodbye to wasted trips and changing room frustration. Select tops or outerwear, 
                pick your size, and see our AI warp fabric textures to realistic human body keypoints.
              </p>
              
              <button
                onClick={() => {
                  setSelectedTryOnProduct(previewProduct);
                  setPersona('customer');
                }}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Try It Now on {previewProduct.name.substring(0, 24)}...</span>
              </button>
            </div>

            {/* Visual Try-On Card Mockup */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm p-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    AI Fit Confidence: 94%
                  </span>
                  <span className="text-emerald-700 font-mono text-[10px] bg-emerald-50 px-2 py-0.5 rounded font-bold border border-emerald-200">
                    Keypoints Mapped
                  </span>
                </div>
                <div className="relative mt-3 rounded-xl overflow-hidden aspect-[4/5] bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80"
                    alt="Try-On Demo"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 text-xs shadow-sm">
                    <p className="font-bold text-slate-900">{previewProduct.name}</p>
                    <p className="text-[11px] text-slate-500 font-medium">Size L • Pitch Black • 650 EGP</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Retailer Partnership Callout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-3">
            Are You a Clothing Retailer in Cairo or Giza?
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
            Join FitFind to tap into shoppers within 5km of your branches. 
            Reduce dead inventory, eliminate empty showroom hours, and let AI forecast what sizes will sell next week.
          </p>
          <button
            onClick={onRequestDemo}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            Request a Retailer Demo
          </button>
        </div>
      </section>

    </div>
  );
};

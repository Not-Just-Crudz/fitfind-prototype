import React, { useState } from 'react';
import { 
  Store as StoreIcon, 
  Layers, 
  CalendarCheck, 
  Truck, 
  Sparkles, 
  Database, 
  MapPin, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Eye,
  Search,
  Building,
  RefreshCw,
  LayoutDashboard,
  Bot,
  Zap,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  Plus,
  ArrowUpRight
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { InventoryManager } from './InventoryManager';
import { ReservationManager } from './ReservationManager';
import { OrderManager } from './OrderManager';
import { InventorySyncSettings } from './InventorySyncSettings';
import { AIDemandIntelligence } from './AIDemandIntelligence';

type DashboardSection = 
  | 'overview'
  | 'inventory'
  | 'reservations'
  | 'orders'
  | 'unmet_radar'
  | 'copilot'
  | 'forecast'
  | 'sync'
  | 'branches';

export const RetailerDashboard: React.FC = () => {
  const { stores, products, reservations, orders, unmetDemands, syncPosErp } = useFitFind();
  const store = stores[0]; // Urban Cairo Apparel

  const [activeSection, setActiveSection] = useState<DashboardSection>('overview');
  const [selectedBranchFilter, setSelectedBranchFilter] = useState<string>('all');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSyncingHeader, setIsSyncingHeader] = useState(false);

  // Compute live metrics
  const totalProductsCount = products.length;
  const activeBranchesCount = store.branches.length;
  const pendingReservationsCount = reservations.filter(r => r.status === 'confirmed' || r.status === 'pending').length;
  const activeOrdersCount = orders.filter(o => o.status === 'pending' || o.status === 'confirmed' || o.status === 'preparing' || o.status === 'out_for_delivery').length;

  // Inventory health counts
  let inStockCount = 0;
  let lowStockCount = 0;
  let outOfStockCount = 0;

  products.forEach(p => {
    p.variants.forEach(v => {
      const totalStock = Object.values(v.branchStock).reduce((sum, qty) => sum + qty, 0);
      if (totalStock === 0) outOfStockCount++;
      else if (totalStock <= 3) lowStockCount++;
      else inStockCount++;
    });
  });

  const handleHeaderSync = () => {
    setIsSyncingHeader(true);
    setTimeout(() => {
      syncPosErp();
      setIsSyncingHeader(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row">
      
      {/* MOBILE HEADER BAR */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <img src={store.logo} alt={store.name} className="w-8 h-8 rounded-lg object-cover" />
          <div>
            <h3 className="font-bold text-xs text-slate-900">{store.name}</h3>
            <span className="text-[10px] text-slate-500">Retailer Workspace</span>
          </div>
        </div>
        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-2 rounded-xl bg-slate-100 text-slate-700"
        >
          {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* LEFT SIDEBAR (Divided into clear sections) */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 shadow-sm
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-5 flex-1 overflow-y-auto">
          
          {/* Store Brand Header */}
          <div className="pb-5 mb-5 border-b border-slate-100 flex items-center gap-3">
            <img
              src={store.logo}
              alt={store.name}
              className="w-11 h-11 rounded-xl object-cover border border-slate-200 bg-slate-100 shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <h2 className="font-extrabold text-slate-900 text-sm truncate leading-snug">
                {store.name}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] text-emerald-700 font-bold uppercase tracking-wider">
                  Odoo POS Live
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 1: OPERATIONS */}
          <div className="mb-6">
            <span className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
              Store Operations
            </span>
            <nav className="space-y-1 text-xs">
              <button
                onClick={() => {
                  setActiveSection('overview');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'overview'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Overview Dashboard</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveSection('inventory');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'inventory'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4" />
                  <span>Branch Inventory</span>
                </div>
                {outOfStockCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold text-[10px] border border-rose-200">
                    {outOfStockCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setActiveSection('reservations');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'reservations'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CalendarCheck className="w-4 h-4" />
                  <span>In-Store Reservations</span>
                </div>
                {pendingReservationsCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                    {pendingReservationsCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setActiveSection('orders');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'orders'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4" />
                  <span>Delivery Orders</span>
                </div>
                {activeOrdersCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[10px]">
                    {activeOrdersCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* SECTION 2: AI & DEMAND INTELLIGENCE */}
          <div className="mb-6">
            <span className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
              AI Demand Intelligence
            </span>
            <nav className="space-y-1 text-xs">
              <button
                onClick={() => {
                  setActiveSection('unmet_radar');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'unmet_radar'
                    ? 'bg-purple-50 text-purple-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Unmet Demand Radar</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold text-[10px] border border-amber-200 animate-pulse">
                  {unmetDemands.filter(u => u.currentStock === 0).length} Alerts
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveSection('copilot');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'copilot'
                    ? 'bg-purple-50 text-purple-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 text-purple-600" />
                  <span>Merchant Copilot (AI)</span>
                </div>
                <span className="text-[10px] text-purple-600 font-mono font-bold">LLM</span>
              </button>

              <button
                onClick={() => {
                  setActiveSection('forecast');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'forecast'
                    ? 'bg-purple-50 text-purple-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                  <span>Demand Forecast</span>
                </div>
              </button>
            </nav>
          </div>

          {/* SECTION 3: INTEGRATIONS & SETTINGS */}
          <div>
            <span className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
              Integrations & Locations
            </span>
            <nav className="space-y-1 text-xs">
              <button
                onClick={() => {
                  setActiveSection('sync');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'sync'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Database className="w-4 h-4" />
                  <span>POS & CSV Ingestion</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveSection('branches');
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeSection === 'branches'
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Building className="w-4 h-4" />
                  <span>Branches & Locations</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px]">
                  4
                </span>
              </button>
            </nav>
          </div>

        </div>

        {/* Sidebar Footer User Profile */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                KM
              </div>
              <div className="min-w-0">
                <span className="font-bold text-slate-900 text-xs block truncate">Karim Mostafa</span>
                <span className="text-[10px] text-slate-500 block truncate">Store Owner</span>
              </div>
            </div>
            <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
              Admin
            </span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA (White/Light Theme) */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Controls Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Retailer Workspace</span>
              <span>/</span>
              <span className="text-slate-700 font-semibold capitalize">
                {activeSection.replace(/_/g, ' ')}
              </span>
            </div>
            <h1 className="text-lg font-black text-slate-900 tracking-tight capitalize mt-0.5">
              {activeSection === 'overview' && 'Store Executive Overview'}
              {activeSection === 'inventory' && 'Multi-Branch Inventory & SKUs'}
              {activeSection === 'reservations' && 'In-Store Hold & Pickup Desk'}
              {activeSection === 'orders' && 'Doorstep Delivery Pipeline'}
              {activeSection === 'unmet_radar' && 'AI Unmet Customer Demand Radar'}
              {activeSection === 'copilot' && 'Merchant Copilot (AI Intelligence)'}
              {activeSection === 'forecast' && 'Demand Forecasting & Intent Signals'}
              {activeSection === 'sync' && 'POS Webhook & Catalog Sync'}
              {activeSection === 'branches' && 'Cairo Store Branches & Logistics'}
            </h1>
          </div>

          {/* Quick Header Tools */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <MapPin className="w-3.5 h-3.5 text-indigo-600" />
              <select
                value={selectedBranchFilter}
                onChange={(e) => setSelectedBranchFilter(e.target.value)}
                className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="all">All Cairo Branches</option>
                {store.branches.map(b => (
                  <option key={b.id} value={b.id}>{b.name} ({b.neighborhood})</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleHeaderSync}
              disabled={isSyncingHeader}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              title="Sync POS Webhook"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingHeader ? 'animate-spin' : ''}`} />
              <span>{isSyncingHeader ? 'Syncing...' : 'Sync Odoo POS'}</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 md:p-8 flex-1">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              
              {/* Executive Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Stat 1 */}
                <div 
                  onClick={() => setActiveSection('reservations')}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-semibold">In-Store Reservations</span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CalendarCheck className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900">{reservations.length}</div>
                  <p className="text-xs text-emerald-700 font-medium mt-1">
                    {pendingReservationsCount} awaiting customer pickup
                  </p>
                </div>

                {/* Stat 2 */}
                <div 
                  onClick={() => setActiveSection('orders')}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-semibold">Delivery Orders</span>
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Truck className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900">{orders.length}</div>
                  <p className="text-xs text-indigo-700 font-medium mt-1">
                    {activeOrdersCount} in preparation / courier
                  </p>
                </div>

                {/* Stat 3 */}
                <div 
                  onClick={() => setActiveSection('inventory')}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-semibold">Catalog Stock Health</span>
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 text-xs font-bold">
                    <span className="text-emerald-700">{inStockCount} Good</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-amber-700">{lowStockCount} Low</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-rose-700">{outOfStockCount} Out</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Across {activeBranchesCount} Cairo branches
                  </p>
                </div>

                {/* Stat 4 */}
                <div 
                  onClick={() => setActiveSection('unmet_radar')}
                  className="p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/90 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-purple-800 mb-1">
                    <span className="font-bold">AI Demand Radar</span>
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="text-2xl font-black text-purple-900">
                    {unmetDemands.filter(u => u.currentStock === 0).length} Active Alerts
                  </div>
                  <p className="text-xs text-amber-800 font-semibold mt-1">
                    ~EGP 114K unrealized demand
                  </p>
                </div>

              </div>

              {/* Two Column Operational Snapshot */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left col (7): Quick Action & Recent Reservations */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <CalendarCheck className="w-4 h-4 text-emerald-600" />
                        <span>Recent In-Store Reservation Requests</span>
                      </h3>
                      <button
                        onClick={() => setActiveSection('reservations')}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                      >
                        <span>View All</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {reservations.slice(0, 3).map(res => (
                        <div key={res.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-indigo-600">{res.code}</span>
                              <strong className="text-slate-900">{res.customerName}</strong>
                            </div>
                            <p className="text-slate-500 text-[11px] mt-0.5">
                              {res.productName} ({res.size}) • {res.branchName}
                            </p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                            {res.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Status Card */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <Truck className="w-4 h-4 text-indigo-600" />
                        <span>Active Courier Dispatches</span>
                      </h3>
                      <button
                        onClick={() => setActiveSection('orders')}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                      >
                        <span>View All</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {orders.slice(0, 2).map(ord => (
                        <div key={ord.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-indigo-600">{ord.orderNumber}</span>
                              <strong className="text-slate-900">{ord.customerName}</strong>
                            </div>
                            <p className="text-slate-500 text-[11px] mt-0.5">
                              {ord.deliveryAddress.district} • {ord.totalEgp} EGP (COD)
                            </p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-bold text-[10px] border border-purple-200">
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right col (5): AI Unmet Demand Callout */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 via-purple-50 to-white border border-indigo-200 shadow-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-indigo-100 mb-3">
                      <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>AI Unmet Demand Radar</span>
                      </span>
                      <button
                        onClick={() => setActiveSection('unmet_radar')}
                        className="text-xs font-bold text-indigo-700 hover:text-indigo-800 cursor-pointer"
                      >
                        Open Radar →
                      </button>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed mb-3">
                      Shoppers in <strong>Nasr City & Heliopolis</strong> generated 194 searches for <em>Raw Edge Hoodies (Size L)</em> but found 0 units in stock.
                    </p>

                    <div className="p-3 bg-white rounded-xl border border-indigo-200 text-xs space-y-1 mb-4 shadow-2xs">
                      <div className="flex justify-between text-slate-500">
                        <span>Estimated Lost Revenue:</span>
                        <strong className="text-rose-600 font-bold">~63,700 EGP</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Weekend Surge Prediction:</span>
                        <strong className="text-emerald-700 font-bold">+38%</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveSection('unmet_radar')}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                    >
                      Review & Execute Restock Plan
                    </button>
                  </div>

                  {/* Quick Copilot Teaser */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Bot className="w-4 h-4 text-purple-600" />
                      <span>Ask Merchant Copilot</span>
                    </h4>
                    <p className="text-xs text-slate-500 mb-3">
                      "Which of my 4 branches has excess inventory that could be transferred to New Cairo?"
                    </p>
                    <button
                      onClick={() => setActiveSection('copilot')}
                      className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
                    >
                      Open Assistant Chat
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: INVENTORY MANAGER */}
          {activeSection === 'inventory' && <InventoryManager />}

          {/* TAB 3: RESERVATIONS MANAGER */}
          {activeSection === 'reservations' && <ReservationManager />}

          {/* TAB 4: ORDERS MANAGER */}
          {activeSection === 'orders' && <OrderManager />}

          {/* TAB 5: UNMET DEMAND RADAR */}
          {activeSection === 'unmet_radar' && <AIDemandIntelligence />}

          {/* TAB 6: MERCHANT COPILOT */}
          {activeSection === 'copilot' && <AIDemandIntelligence />}

          {/* TAB 7: DEMAND FORECAST */}
          {activeSection === 'forecast' && <AIDemandIntelligence />}

          {/* TAB 8: POS / CSV INGESTION */}
          {activeSection === 'sync' && <InventorySyncSettings />}

          {/* TAB 9: BRANCHES & LOCATIONS */}
          {activeSection === 'branches' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.branches.map(branch => (
                  <div key={branch.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">{branch.name}</h3>
                        <p className="text-xs text-indigo-600 font-semibold flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{branch.neighborhood}, {branch.city}</span>
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                        Operational
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">{branch.address}</p>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 text-slate-500">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Hours</span>
                        <span>{branch.openingHours}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Phone</span>
                        <span>{branch.phone}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Pickup Time</span>
                        <strong className="text-emerald-700">~{branch.pickupReadyMins} mins ready</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Delivery Fee</span>
                        <strong className="text-slate-900">{branch.deliveryFeeEgp} EGP</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
};

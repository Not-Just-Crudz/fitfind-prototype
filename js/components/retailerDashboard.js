// FitFind - Minimalist White Retailer Dashboard with Divided Sidebar (Full Spec)
import { store } from '../store.js';
import { formatEgp, escapeHtml, showToast } from '../utils.js';

export function renderRetailerDashboard(state) {
  const activeStore = state.stores.find(s => s.id === state.retailerSelectedStoreId) || state.stores[0];
  const storeProducts = state.products.filter(p => p.storeId === activeStore.id);
  const storeReservations = state.reservations.filter(r => r.storeId === activeStore.id);
  const storeOrders = state.orders.filter(o => o.storeId === activeStore.id);
  const storeQuestions = state.questions.filter(q => q.storeId === activeStore.id);
  const storeCommissions = state.commissions.filter(c => c.storeId === activeStore.id);

  const pendingResCount = storeReservations.filter(r => r.status !== 'closed' && r.status !== 'rejected').length;
  const pendingQaCount = storeQuestions.filter(q => q.status === 'pending').length;

  const sidebarSections = [
    {
      title: 'Store Operations',
      items: [
        { id: 'overview', label: 'Overview & Analytics', icon: 'grid' },
        { id: 'reservations', label: 'Reservations & QR Desk', icon: 'qr', badge: pendingResCount },
        { id: 'orders', label: 'Orders & Fulfillment', icon: 'truck', badge: storeOrders.filter(o => o.status !== 'delivered').length },
        { id: 'qa', label: 'Customer Q&A', icon: 'chat', badge: pendingQaCount, badgeColor: 'bg-amber-50 text-amber-700 border-amber-200' }
      ]
    },
    {
      title: 'Catalog & Inventory',
      items: [
        { id: 'inventory', label: 'Branch Inventory', icon: 'box' },
        { id: 'pos_sync', label: 'POS Sync & CSV Ingest', icon: 'refresh' },
        { id: 'branches', label: 'Store Profile & Branches', icon: 'store' }
      ]
    },
    {
      title: 'AI Demand Intelligence',
      items: [
        { id: 'unmet_demand', label: 'Unmet Demand Radar', icon: 'radar', badge: state.unmetDemands.length, badgeColor: 'bg-rose-50 text-rose-700 border-rose-200' },
        { id: 'forecasting', label: 'Demand Forecasting', icon: 'chart' },
        { id: 'copilot', label: 'AI Retail Assistant', icon: 'sparkles' }
      ]
    },
    {
      title: 'Business & Settings',
      items: [
        { id: 'commissions', label: 'Sales & Commissions', icon: 'dollar' },
        { id: 'subscription', label: 'Subscription & Plan', icon: 'award' },
        { id: 'staff', label: 'Staff & Permissions', icon: 'users' }
      ]
    }
  ];

  function getIcon(name) {
    const icons = {
      grid: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
      box: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>',
      qr: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>',
      truck: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/>',
      chat: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>',
      radar: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      chart: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>',
      sparkles: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
      refresh: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
      store: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
      dollar: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      award: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
      users: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>'
    };
    return `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${icons[name] || icons.grid}</svg>`;
  }

  return `
    <div class="min-h-[calc(100vh-4rem)] bg-white flex flex-col lg:flex-row">
      
      <!-- Divided White Sidebar -->
      <aside class="w-full lg:w-72 lg:shrink-0 bg-slate-50/50 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
        <div class="p-4 space-y-5">
          
          <!-- Active Store Switcher -->
          <div class="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center gap-2.5">
              <img src="${escapeHtml(activeStore.logo)}" class="w-8 h-8 rounded-xl object-cover border border-slate-200" alt="" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(activeStore.name)}</div>
                <div class="text-[10px] text-emerald-600 font-semibold">${escapeHtml(activeStore.subscription.plan)}</div>
              </div>
            </div>
            <select id="retailer-store-select" class="w-full text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none">
              ${state.stores.map(s => `
                <option value="${s.id}" ${s.id === activeStore.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>
              `).join('')}
            </select>
          </div>

          <!-- Divided Sections Navigation -->
          <nav class="space-y-5">
            ${sidebarSections.map((section, idx) => `
              <div class="${idx > 0 ? 'pt-4 border-t border-slate-200/80' : ''}">
                <div class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  ${escapeHtml(section.title)}
                </div>
                <div class="space-y-0.5">
                  ${section.items.map(item => {
                    const active = state.retailerTab === item.id;
                    return `
                      <button
                        data-action="set-retailer-tab"
                        data-tab="${item.id}"
                        class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                          active
                            ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                            : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                        }"
                      >
                        <span class="flex items-center gap-2.5">
                          <span class="${active ? 'text-indigo-600' : 'text-slate-400'}">${getIcon(item.icon)}</span>
                          <span>${escapeHtml(item.label)}</span>
                        </span>
                        ${item.badge !== undefined && item.badge > 0 ? `
                          <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold border ${item.badgeColor || 'bg-slate-100 text-slate-700 border-slate-200'}">
                            ${item.badge}
                          </span>
                        ` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </nav>

        </div>

        <div class="p-4 border-t border-slate-200 hidden lg:block">
          <div class="text-[11px] text-slate-500 flex items-center justify-between">
            <span>POS Sync: <strong class="text-slate-800">${escapeHtml(activeStore.inventoryIntegration.lastSyncAt)}</strong></span>
            <button data-action="sync-pos" class="text-indigo-600 font-semibold hover:underline">Sync</button>
          </div>
        </div>
      </aside>

      <!-- Main White Workspace -->
      <main class="flex-1 p-6 lg:p-8 bg-white overflow-y-auto">
        ${renderRetailerContent(state, activeStore, storeProducts, storeReservations, storeOrders, storeQuestions, storeCommissions)}
      </main>
    </div>

    ${renderRecordPurchaseModal(state)}
  `;
}

function renderRetailerContent(state, activeStore, products, reservations, orders, questions, commissions) {
  switch (state.retailerTab) {
    case 'overview':
      return renderOverviewTab(state, activeStore, products, reservations, commissions);
    case 'reservations':
      return renderReservationsTab(reservations);
    case 'orders':
      return renderOrdersTab(orders);
    case 'qa':
      return renderQaTab(questions);
    case 'inventory':
      return renderInventoryTab(state, activeStore, products);
    case 'pos_sync':
      return renderPosSyncTab(activeStore);
    case 'branches':
      return renderBranchesTab(activeStore);
    case 'unmet_demand':
      return renderUnmetDemandTab(state);
    case 'forecasting':
      return renderForecastingTab(activeStore);
    case 'copilot':
      return renderCopilotTab(state);
    case 'commissions':
      return renderCommissionsTab(commissions);
    case 'subscription':
      return renderSubscriptionTab(activeStore);
    case 'staff':
      return renderStaffTab(activeStore);
    default:
      return renderOverviewTab(state, activeStore, products, reservations, commissions);
  }
}

function renderOverviewTab(state, activeStore, products, reservations, commissions) {
  const totalViews = products.reduce((s, p) => s + p.viewsCount, 0);
  const qrVerifiedCount = reservations.filter(r => r.status === 'qr_verified' || r.status === 'closed').length;
  const actualSalesTotal = commissions.reduce((s, c) => s + c.actualPurchasedEgp, 0);

  return `
    <div class="max-w-5xl space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Merchant Overview & Analytics</h1>
          <p class="text-xs text-slate-500 mt-1">Distinguishing customer interest, reservations, QR-verified visits, and actual recorded sales.</p>
        </div>
        <div class="flex items-center gap-2">
          <button data-action="set-retailer-tab" data-tab="reservations" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50">Open QR Desk</button>
          <button data-action="set-retailer-tab" data-tab="unmet_demand" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">AI Demand Radar</button>
        </div>
      </div>

      <!-- Funnel KPI Cards (Clearly separated per spec) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">1. Customer Interest</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${totalViews.toLocaleString()}</div>
          <div class="text-[11px] text-slate-500 mt-1">Product views (not sales)</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">2. Reservations</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${reservations.length}</div>
          <div class="text-[11px] text-slate-500 mt-1">Pending, Ready & Closed</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-[11px] font-bold uppercase tracking-wider text-amber-600">3. QR Verified Visits</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${qrVerifiedCount}</div>
          <div class="text-[11px] text-slate-500 mt-1">Customer arrived at branch</div>
        </div>
        <div class="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/30">
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">4. Actual Recorded Sales</div>
          <div class="font-display text-2xl font-bold text-emerald-900 mt-1.5">${formatEgp(actualSalesTotal)}</div>
          <div class="text-[11px] text-emerald-700 mt-1">Commissionable purchases</div>
        </div>
      </div>

      ${state.unmetDemands.length > 0 ? `
        <div class="p-5 rounded-2xl border border-indigo-200 bg-indigo-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <span class="w-2 h-2 rounded-full bg-rose-500 radar-pulse"></span>
              AI Unmet Demand Opportunity
            </div>
            <p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(state.unmetDemands[0].aiRestockRecommendation)}</p>
          </div>
          <button data-action="apply-restock" data-unmet-id="${state.unmetDemands[0].id}" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0">
            1-Click Restock (25 Units)
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

function renderReservationsTab(reservations) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Reservations & QR Verification Desk</h1>
          <p class="text-xs text-slate-500 mt-1">Lifecycle: Pending → Approved → Ready → QR Verified → Record Actual Sale → Closed.</p>
        </div>
      </div>

      <!-- QR Scanner Simulation Box -->
      <form id="qr-verify-form" class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div class="flex-1">
          <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Single-Use QR Token Scanner</label>
          <input name="qrCode" placeholder="Enter customer reservation code (e.g. FF-RES-4912)" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono" required />
        </div>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold self-end">
          Verify QR Arrival
        </button>
      </form>

      <div class="space-y-3">
        ${reservations.map(r => {
          const badgeStyle = r.status === 'pending'
            ? 'bg-amber-50 text-amber-700 border-amber-200'
            : r.status === 'approved' || r.status === 'ready'
            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
            : r.status === 'qr_verified'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-slate-100 text-slate-600 border-slate-200';

          return `
            <div class="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <img src="${escapeHtml(r.productImage)}" class="w-14 h-16 rounded-xl object-cover border border-slate-200" alt="" />
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-900">${escapeHtml(r.code)}</span>
                    <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${badgeStyle}">${escapeHtml(r.status.replace(/_/g, ' '))}</span>
                    ${r.outcome ? `<span class="text-[11px] font-semibold text-emerald-700">Outcome: ${escapeHtml(r.outcome)} (${formatEgp(r.actualPurchasedEgp)})</span>` : ''}
                  </div>
                  <div class="text-sm font-bold text-slate-900 mt-1">${escapeHtml(r.productName)} (Size ${escapeHtml(r.size)}) · ${formatEgp(r.priceEgp)}</div>
                  <div class="text-xs text-slate-500 mt-0.5">${escapeHtml(r.customerName)} · ${escapeHtml(r.branchName)} · ${escapeHtml(r.pickupDate)} ${escapeHtml(r.pickupTimeSlot)}</div>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2 shrink-0">
                ${r.status === 'pending' ? `
                  <button data-action="update-res-status" data-id="${r.id}" data-status="approved" class="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Approve</button>
                  <button data-action="update-res-status" data-id="${r.id}" data-status="rejected" class="px-3 py-2 rounded-xl border border-rose-200 text-rose-600 text-xs font-semibold">Reject</button>
                ` : ''}
                ${r.status === 'approved' ? `
                  <button data-action="update-res-status" data-id="${r.id}" data-status="ready" class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Mark Ready</button>
                ` : ''}
                ${r.status === 'ready' ? `
                  <button data-action="update-res-status" data-id="${r.id}" data-status="qr_verified" class="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold">Verify QR Arrival</button>
                ` : ''}
                ${r.status === 'qr_verified' ? `
                  <button data-action="open-record-sale" data-id="${r.id}" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                    Record In-Store Sale →
                  </button>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderRecordPurchaseModal(state) {
  if (!state.recordingSaleForReservationId) return '';
  const res = state.reservations.find(r => r.id === state.recordingSaleForReservationId);
  if (!res) return '';

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-record-sale">
      <div class="modal-content bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 p-6 space-y-5" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Commissionable Sale Recording</span>
            <h3 class="text-base font-bold text-slate-900">Record Actual In-Store Purchase</h3>
          </div>
          <button data-action="close-record-sale" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
          <div class="font-bold text-slate-900">${escapeHtml(res.code)} · ${escapeHtml(res.customerName)}</div>
          <div class="text-slate-600">Reserved: ${escapeHtml(res.productName)} (${formatEgp(res.priceEgp)})</div>
        </div>

        <form id="record-sale-form" class="space-y-4">
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Visit Outcome</label>
            <select name="outcome" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs">
              <option value="Full Purchase">Full Purchase (Bought Reserved Item)</option>
              <option value="Partial Purchase">Partial Purchase (Bought Subset)</option>
              <option value="Visited - No Purchase">Visited - No Purchase (0 EGP)</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Actual Amount Paid In-Store (EGP)</label>
            <input name="actualPurchasedEgp" type="number" min="0" value="${res.priceEgp}" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
            <p class="text-[10px] text-slate-400 mt-1">8% FitFind commission applies only to actual purchased items (14-day return buffer).</p>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
            Save Sale & Close Reservation
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderOrdersTab(orders) {
  const statuses = ['pending', 'confirmed', 'preparing', 'ready_for_shipment', 'shipped', 'out_for_delivery', 'delivered'];
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Future Expansion Scope</span>
        <h1 class="font-display text-2xl font-bold text-slate-900 mt-1">Order & Deliver Fulfillment</h1>
        <p class="text-xs text-slate-500 mt-1">Lifecycle: Pending → Confirmed → Preparing → Ready for Shipment → Shipped → Out for Delivery → Delivered.</p>
      </div>
      <div class="space-y-3">
        ${orders.map(o => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span class="font-mono text-xs font-bold text-slate-900">${escapeHtml(o.orderNumber)}</span>
                <span class="ml-2 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">${escapeHtml(o.status.replace(/_/g, ' '))}</span>
              </div>
              <span class="text-sm font-bold text-slate-900">${formatEgp(o.totalEgp)}</span>
            </div>
            <div class="text-xs text-slate-600">
              Customer: <strong class="text-slate-900">${escapeHtml(o.customerName)}</strong> · ${escapeHtml(o.deliveryAddress.district)}, ${escapeHtml(o.deliveryAddress.street)}
            </div>
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
              ${statuses.map(st => `
                <button
                  data-action="update-order-status"
                  data-id="${o.id}"
                  data-status="${st}"
                  class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${o.status === st ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}"
                >${st.replace(/_/g, ' ')}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderQaTab(questions) {
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Customer Questions & Answers</h1>
        <p class="text-xs text-slate-500 mt-1">Questions submitted by shoppers are answered directly by authorized store staff.</p>
      </div>
      <div class="space-y-4">
        ${questions.map(q => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-indigo-600">${escapeHtml(q.productName)}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${q.status === 'answered' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${q.status}</span>
            </div>
            <p class="text-sm font-bold text-slate-900">"${escapeHtml(q.question)}"</p>
            <div class="text-[11px] text-slate-400">Asked by ${escapeHtml(q.customerName)} · ${escapeHtml(q.createdAt)}</div>
            ${q.answer ? `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <strong>Staff Answer:</strong> ${escapeHtml(q.answer)}
              </div>
            ` : `
              <form class="qa-reply-form flex gap-2 pt-1" data-qa-id="${q.id}">
                <input name="answer" required placeholder="Type your store reply..." class="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                <button type="submit" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Publish Reply</button>
              </form>
            `}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderInventoryTab(state, activeStore, products) {
  const branchFilter = state.retailerBranchFilter;
  const branchesToShow = branchFilter === 'all' ? activeStore.branches : activeStore.branches.filter(b => b.id === branchFilter);

  return `
    <div class="max-w-6xl space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Branch Inventory Matrix</h1>
          <p class="text-xs text-slate-500 mt-1">Manage stock per Store → Product → Variant → Branch.</p>
        </div>
        <select id="retailer-branch-filter" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
          <option value="all" ${branchFilter === 'all' ? 'selected' : ''}>All Branches (${activeStore.branches.length})</option>
          ${activeStore.branches.map(b => `
            <option value="${b.id}" ${branchFilter === b.id ? 'selected' : ''}>${escapeHtml(b.name)} (${escapeHtml(b.neighborhood)})</option>
          `).join('')}
        </select>
      </div>

      <div class="space-y-6">
        ${products.map(p => `
          <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            <div class="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200 flex items-center gap-3">
              <img src="${escapeHtml(p.imageUrl)}" class="w-10 h-10 rounded-lg object-cover border border-slate-200" alt="" />
              <div>
                <h3 class="text-sm font-bold text-slate-900">${escapeHtml(p.name)}</h3>
                <p class="text-[11px] text-slate-500">Base Price: ${formatEgp(p.basePriceEgp)}</p>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-white border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <tr>
                    <th class="px-5 py-3">Variant / SKU</th>
                    ${branchesToShow.map(b => `<th class="px-4 py-3">${escapeHtml(b.neighborhood)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${p.variants.map(v => `
                    <tr class="hover:bg-slate-50/50">
                      <td class="px-5 py-3">
                        <div class="font-bold text-slate-900">Size ${escapeHtml(v.size)} · ${escapeHtml(v.colorName)}</div>
                        <div class="font-mono text-[10px] text-slate-400">${escapeHtml(v.sku)}</div>
                      </td>
                      ${branchesToShow.map(b => {
                        const qty = v.branchStock[b.id] ?? 0;
                        return `
                          <td class="px-4 py-3">
                            <div class="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg p-1">
                              <button data-action="adjust-stock" data-product-id="${p.id}" data-variant-id="${v.id}" data-branch-id="${b.id}" data-delta="-1" class="w-6 h-6 rounded bg-white border border-slate-200 font-bold">-</button>
                              <span class="w-6 text-center font-bold ${qty === 0 ? 'text-rose-600' : qty <= 2 ? 'text-amber-600' : 'text-slate-900'}">${qty}</span>
                              <button data-action="adjust-stock" data-product-id="${p.id}" data-variant-id="${v.id}" data-branch-id="${b.id}" data-delta="1" class="w-6 h-6 rounded bg-white border border-slate-200 font-bold">+</button>
                            </div>
                          </td>
                        `;
                      }).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderPosSyncTab(activeStore) {
  const integ = activeStore.inventoryIntegration;
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">POS Sync & CSV/Excel Bulk Ingest</h1>
        <p class="text-xs text-slate-500 mt-1">Read-only external inventory synchronization (does not modify retailer production POS) + CSV fallback.</p>
      </div>

      <div class="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200">Read-Only Connector Healthy</span>
            <h3 class="text-base font-bold text-slate-900 mt-2">${escapeHtml(integ.systemName)}</h3>
            <p class="text-xs text-slate-500 mt-0.5">Mode: ${escapeHtml(integ.syncMode)} · Last Sync: ${escapeHtml(integ.lastSyncAt)}</p>
          </div>
          <button data-action="sync-pos" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Run Read-Only Sync</button>
        </div>
        <div class="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
          <div>Synced SKUs: <strong>${integ.totalSyncedSkus}</strong></div>
          <div>Failed Attempts: <strong>${integ.failedAttempts}</strong></div>
          <div>Validation Warnings: <strong class="text-amber-600">${integ.validationWarnings}</strong></div>
        </div>
      </div>

      <div class="p-8 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50/50 text-center space-y-3">
        <h3 class="text-sm font-bold text-slate-900">CSV / Excel Bulk Catalog Import</h3>
        <p class="text-xs text-slate-500">Validates product, variant, branch, price, and stock fields before updating.</p>
        <button data-action="import-sample-csv" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
          Import Sample Fall Capsule CSV
        </button>
      </div>
    </div>
  `;
}

function renderBranchesTab(activeStore) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Store Profile & Cairo Branches</h1>
        <p class="text-xs text-slate-500 mt-1">${escapeHtml(activeStore.tagline)} · ${escapeHtml(activeStore.instagram || '')}</p>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        ${activeStore.branches.map(b => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-900">${escapeHtml(b.name)}</h3>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">${escapeHtml(b.neighborhood)}</span>
            </div>
            <p class="text-xs text-slate-500">${escapeHtml(b.address)}</p>
            <div class="text-[11px] text-slate-600 pt-2 border-t border-slate-100 flex justify-between">
              <span>Hours: <strong>${escapeHtml(b.openingHours)}</strong></span>
              <span>Phone: <strong>${escapeHtml(b.phone)}</strong></span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderUnmetDemandTab(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <span class="text-[10px] font-bold uppercase tracking-wider text-rose-600">AI Feature 4</span>
        <h1 class="font-display text-2xl font-bold text-slate-900 mt-1">Unmet Demand Detection</h1>
        <p class="text-xs text-slate-500 mt-1">Repeated searches and zero-stock views across Cairo neighborhoods.</p>
      </div>
      ${state.unmetDemands.length === 0 ? `
        <div class="p-10 text-center rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">All high-demand stockouts resolved!</div>
      ` : state.unmetDemands.map(u => `
        <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-rose-600">${escapeHtml(u.neighborhood)} · ${u.searchImpressions} searches</span>
              <h3 class="text-base font-bold text-slate-900 mt-0.5">${escapeHtml(u.queryOrItem)} (Size ${escapeHtml(u.size)})</h3>
            </div>
            <div class="text-right font-display text-lg font-bold text-rose-600">${formatEgp(u.estimatedLostRevenueEgp)} lost</div>
          </div>
          <p class="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">${escapeHtml(u.aiRestockRecommendation)}</p>
          <div class="flex justify-end">
            <button data-action="apply-restock" data-unmet-id="${u.id}" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Execute AI Restock (+25 Units)</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderForecastingTab(activeStore) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">AI Feature 5</span>
        <h1 class="font-display text-2xl font-bold text-slate-900 mt-1">Demand Forecasting</h1>
        <p class="text-xs text-slate-500 mt-1">30-day projections based on historical sales, reservations, views, and seasonal patterns for ${escapeHtml(activeStore.name)}.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
          <span class="badge-clean bg-emerald-50 text-emerald-700">Confidence: 88% (High)</span>
          <h3 class="text-sm font-bold text-slate-900 pt-1">Hoodies & Outerwear</h3>
          <div class="font-display text-2xl font-bold text-indigo-600">+34% Demand</div>
          <p class="text-xs text-slate-500">Next 30 days · Driven by Nasr City & New Cairo evening searches.</p>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
          <span class="badge-clean bg-indigo-50 text-indigo-700">Confidence: 76% (Medium)</span>
          <h3 class="text-sm font-bold text-slate-900 pt-1">Cargo & Wide-Leg Pants</h3>
          <div class="font-display text-2xl font-bold text-slate-900">+18% Demand</div>
          <p class="text-xs text-slate-500">Next 30 days · Steady reservation-to-purchase conversion.</p>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
          <span class="badge-clean bg-slate-200 text-slate-700">Insufficient History</span>
          <h3 class="text-sm font-bold text-slate-900 pt-1">Accessories</h3>
          <div class="font-display text-lg font-bold text-slate-500">Pending Data</div>
          <p class="text-xs text-slate-500">At least 30 days of actual recorded sales required for reliable forecasting.</p>
        </div>
      </div>
    </div>
  `;
}

function renderCopilotTab(state) {
  return `
    <div class="max-w-4xl h-[calc(100vh-11rem)] flex flex-col border border-slate-200 rounded-3xl overflow-hidden bg-white">
      <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 class="text-sm font-bold text-slate-900">AI Retail Assistant</h2>
          <p class="text-[11px] text-slate-500">Grounded strictly in your authorized store & branch records</p>
        </div>
        <span class="badge-clean bg-indigo-50 text-indigo-700 border border-indigo-200">Tenant Isolated</span>
      </div>
      <div class="flex-1 overflow-y-auto p-6 space-y-4">
        ${state.copilotMessages.map(m => `
          <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
            <div class="max-w-lg px-4 py-3 rounded-2xl text-xs leading-relaxed ${m.role === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800 border border-slate-200'}">
              ${escapeHtml(m.text)}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="px-6 py-2 border-t border-slate-100 flex gap-2 overflow-x-auto bg-slate-50/40">
        <button data-action="copilot-prompt" data-prompt="What is my reservation-to-purchase conversion rate?" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold">Conversion rate?</button>
        <button data-action="copilot-prompt" data-prompt="Which branch received the most reservations?" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold">Top branch?</button>
        <button data-action="copilot-prompt" data-prompt="Which sizes are frequently unavailable?" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold">Unavailable sizes?</button>
      </div>
      <form id="copilot-form" class="p-4 border-t border-slate-200 flex gap-2 bg-white">
        <input id="copilot-input" placeholder="Ask about your store performance..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none" />
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold">Send</button>
      </form>
    </div>
  `;
}

function renderCommissionsTab(commissions) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Sales & Commission Ledger</h1>
        <p class="text-xs text-slate-500 mt-1">8% commission calculated only on actual recorded purchases, with a 14-day return buffer.</p>
      </div>
      <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase text-slate-400">
            <tr>
              <th class="px-5 py-3">Reservation</th>
              <th class="px-4 py-3">Branch</th>
              <th class="px-4 py-3">Actual Sale</th>
              <th class="px-4 py-3">Commission (8%)</th>
              <th class="px-4 py-3">Status (14d Buffer)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${commissions.map(c => `
              <tr>
                <td class="px-5 py-3 font-mono font-bold text-slate-900">${escapeHtml(c.reservationCode)}</td>
                <td class="px-4 py-3 text-slate-600">${escapeHtml(c.branchName)}</td>
                <td class="px-4 py-3 font-bold text-slate-900">${formatEgp(c.actualPurchasedEgp)}</td>
                <td class="px-4 py-3 font-bold text-indigo-600">${formatEgp(c.commissionAmountEgp)}</td>
                <td class="px-4 py-3">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    c.status === 'settled' ? 'bg-emerald-50 text-emerald-700' : c.status === 'due' ? 'bg-indigo-50 text-indigo-700' : c.status === 'reversed' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                  }">${escapeHtml(c.status)} (${escapeHtml(c.bufferEndsIn)})</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSubscriptionTab(activeStore) {
  const sub = activeStore.subscription;
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Subscription & Hybrid Access Plan</h1>
        <p class="text-xs text-slate-500 mt-1">If a paid subscription expires, your Free Basic Listing remains active on FitFind.</p>
      </div>
      <div class="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span class="badge-clean bg-indigo-50 text-indigo-700 border border-indigo-200">${escapeHtml(sub.status.toUpperCase())}</span>
          <h3 class="text-xl font-bold text-slate-900 mt-2">${escapeHtml(sub.plan)}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${sub.priceEgp > 0 ? `${formatEgp(sub.priceEgp)} / ${sub.billingCycle} · Renews ${sub.renewsAt}` : 'Free forever basic marketplace presence'}</p>
          <div class="flex flex-wrap gap-2 mt-3">
            ${sub.features.map(f => `<span class="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700">✓ ${escapeHtml(f)}</span>`).join('')}
          </div>
        </div>
        <button data-action="toggle-store-sub" data-store-id="${activeStore.id}" class="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50 shrink-0">
          Switch to ${sub.tier === 'pro' ? 'Free Basic Plan' : 'Pro Growth Plan'}
        </button>
      </div>
    </div>
  `;
}

function renderStaffTab(activeStore) {
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Staff & Branch Permissions</h1>
        <p class="text-xs text-slate-500 mt-1">Role-based access: Owner (Organization), Manager (Assigned Branches), Staff (Reservations & Sales).</p>
      </div>
      <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase text-slate-400">
            <tr>
              <th class="px-5 py-3">Member</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3">Branch Access</th>
              <th class="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${activeStore.staff.map(s => `
              <tr>
                <td class="px-5 py-3">
                  <div class="font-bold text-slate-900">${escapeHtml(s.name)}</div>
                  <div class="text-[11px] text-slate-400">${escapeHtml(s.email)}</div>
                </td>
                <td class="px-4 py-3 font-semibold text-indigo-600">${escapeHtml(s.role)}</td>
                <td class="px-4 py-3 text-slate-600">${escapeHtml(s.branchAccess)}</td>
                <td class="px-4 py-3"><span class="badge-clean bg-emerald-50 text-emerald-700">${escapeHtml(s.status)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function bindRetailerEvents(root) {
  const storeSelect = root.querySelector('#retailer-store-select');
  if (storeSelect) {
    storeSelect.addEventListener('change', (e) => {
      store.setState({ retailerSelectedStoreId: e.target.value, retailerBranchFilter: 'all' });
    });
  }

  const branchFilter = root.querySelector('#retailer-branch-filter');
  if (branchFilter) {
    branchFilter.addEventListener('change', (e) => {
      store.setState({ retailerBranchFilter: e.target.value });
    });
  }

  const qrForm = root.querySelector('#qr-verify-form');
  if (qrForm) {
    qrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(qrForm);
      store.verifyQrByCode(fd.get('qrCode'));
    });
  }

  const saleForm = root.querySelector('#record-sale-form');
  if (saleForm) {
    saleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(saleForm);
      store.recordInStorePurchase({
        reservationId: store.state.recordingSaleForReservationId,
        outcome: fd.get('outcome'),
        actualPurchasedEgp: fd.get('actualPurchasedEgp')
      });
    });
  }

  root.querySelectorAll('.qa-reply-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      store.answerQuestion(form.dataset.qaId, fd.get('answer'));
    });
  });

  const copilotForm = root.querySelector('#copilot-form');
  if (copilotForm) {
    copilotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = root.querySelector('#copilot-input');
      const text = input?.value?.trim();
      if (!text) return;
      sendCopilotMessage(text);
    });
  }
}

export function sendCopilotMessage(userText) {
  const messages = [...store.state.copilotMessages, { role: 'user', text: userText }];
  store.setState({ copilotMessages: messages });

  setTimeout(() => {
    const q = userText.toLowerCase();
    let reply = 'Based on your authorized store records over the last 30 days, your Citystars Nasr City branch drives 62% of all reservations.';
    if (q.includes('conversion')) {
      reply = 'Over the last 30 days, your QR-verified visit to actual recorded purchase conversion rate is 68% (based on recorded in-store sales, excluding pending reservations).';
    } else if (q.includes('branch')) {
      reply = 'Citystars Branch (Nasr City) received the highest number of reservations this month, followed by 5A by The Waterway (New Cairo).';
    } else if (q.includes('size') || q.includes('unavailable')) {
      reply = 'Size L Pitch Black Heavyweight Hoodie has 194 unmet searches in Nasr City with 0 units in stock. Check the Unmet Demand Radar to restock.';
    }
    store.setState({
      copilotMessages: [...store.state.copilotMessages, { role: 'assistant', text: reply }]
    });
  }, 400);
}

export function importSampleCsv() {
  const sampleProducts = [
    {
      id: 'prod-csv-' + Date.now(),
      storeId: store.state.retailerSelectedStoreId,
      storeName: store.state.stores.find(s => s.id === store.state.retailerSelectedStoreId)?.name || 'Urban Cairo Apparel',
      storeLogo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=100&q=80',
      name: 'Merino Knit Relaxed Polo',
      category: 't-shirts',
      brand: 'Urban Cairo',
      description: 'Imported via CSV Bulk Ingest. Breathable fine-gauge knit polo.',
      basePriceEgp: 540,
      rating: 4.9,
      reviewCount: 12,
      imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
      garmentType: 'top',
      tryOnSupported: true,
      tags: ['CSV Imported', 'NewDrop'],
      viewsCount: 120,
      tryOnCount: 15,
      variants: [
        {
          id: 'var-csv-m-' + Date.now(),
          productId: 'prod-csv-' + Date.now(),
          size: 'M',
          colorName: 'Oatmeal',
          colorHex: '#e5e0d8',
          sku: 'UC-CSV-01-M',
          branchStock: { 'branch-nasr-city': 10, 'branch-new-cairo': 8, 'branch-nt-heliopolis': 10 },
          branchPriceEgp: { 'branch-nasr-city': 540, 'branch-new-cairo': 540, 'branch-nt-heliopolis': 540 }
        }
      ]
    }
  ];
  store.importCsvProducts(sampleProducts);
  showToast('CSV Imported', 'Validated & added new product to live Customer Catalog!', 'success');
}

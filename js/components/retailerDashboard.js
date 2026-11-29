// FitFind - Minimalist White Retailer Dashboard with Divided Sidebar
import { store } from '../store.js';
import { formatEgp, escapeHtml, showToast } from '../utils.js';

export function renderRetailerDashboard(state) {
  const activeStore = state.stores.find(s => s.id === state.retailerSelectedStoreId) || state.stores[0];
  const storeProducts = state.products.filter(p => p.storeId === activeStore.id);
  const storeReservations = state.reservations.filter(r => r.storeId === activeStore.id);
  const storeOrders = state.orders.filter(o => o.storeId === activeStore.id);

  const sidebarSections = [
    {
      title: 'Store Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: 'grid' },
        { id: 'inventory', label: 'Branch Inventory', icon: 'box' },
        { id: 'reservations', label: 'QR Pickup Desk', icon: 'qr', badge: storeReservations.filter(r => r.status !== 'picked_up').length },
        { id: 'orders', label: 'Orders & Fulfillment', icon: 'truck', badge: storeOrders.filter(o => o.status !== 'delivered').length }
      ]
    },
    {
      title: 'AI Demand Intelligence',
      items: [
        { id: 'unmet_demand', label: 'Unmet Demand Radar', icon: 'radar', badge: state.unmetDemands.length, badgeColor: 'bg-rose-50 text-rose-700 border-rose-200' },
        { id: 'copilot', label: 'Merchant Copilot', icon: 'sparkles' },
        { id: 'heatmap', label: 'Cairo Heatmap', icon: 'map' }
      ]
    },
    {
      title: 'Integrations & Locations',
      items: [
        { id: 'pos_sync', label: 'POS Sync & Webhook', icon: 'refresh' },
        { id: 'csv_import', label: 'CSV Catalog Ingest', icon: 'upload' },
        { id: 'branches', label: 'Cairo Branches', icon: 'store' }
      ]
    }
  ];

  function getIcon(name) {
    const icons = {
      grid: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
      box: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>',
      qr: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>',
      truck: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/>',
      radar: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      sparkles: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
      map: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>',
      refresh: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
      upload: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>',
      store: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>'
    };
    return `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${icons[name] || icons.grid}</svg>`;
  }

  return `
    <div class="min-h-[calc(100vh-4rem)] bg-white flex flex-col lg:flex-row">
      
      <!-- Divided White Sidebar -->
      <aside class="w-full lg:w-68 lg:shrink-0 bg-slate-50/50 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
        <div class="p-4 space-y-6">
          
          <!-- Active Store Switcher -->
          <div class="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center gap-2.5">
              <img src="${escapeHtml(activeStore.logo)}" class="w-8 h-8 rounded-xl object-cover border border-slate-200" alt="" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(activeStore.name)}</div>
                <div class="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  ${activeStore.branches.length} Cairo Branches Live
                </div>
              </div>
            </div>
            <select id="retailer-store-select" class="w-full text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none">
              ${state.stores.map(s => `
                <option value="${s.id}" ${s.id === activeStore.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>
              `).join('')}
            </select>
          </div>

          <!-- Divided Sections Navigation -->
          <nav class="space-y-6">
            ${sidebarSections.map((section, idx) => `
              <div class="${idx > 0 ? 'pt-4 border-t border-slate-200/80' : ''}">
                <div class="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  ${escapeHtml(section.title)}
                </div>
                <div class="space-y-1">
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

        <!-- Sidebar Footer -->
        <div class="p-4 border-t border-slate-200 hidden lg:block">
          <div class="text-[11px] text-slate-500 flex items-center justify-between">
            <span>POS Sync: <strong class="text-slate-800">${escapeHtml(activeStore.inventoryIntegration.lastSyncAt)}</strong></span>
            <button data-action="sync-pos" class="text-indigo-600 font-semibold hover:underline">Sync</button>
          </div>
        </div>
      </aside>

      <!-- Main White Workspace -->
      <main class="flex-1 p-6 lg:p-8 bg-white overflow-y-auto">
        ${renderRetailerContent(state, activeStore, storeProducts, storeReservations, storeOrders)}
      </main>
    </div>
  `;
}

function renderRetailerContent(state, activeStore, products, reservations, orders) {
  switch (state.retailerTab) {
    case 'overview':
      return renderOverviewTab(state, activeStore, products, reservations, orders);
    case 'inventory':
      return renderInventoryTab(state, activeStore, products);
    case 'reservations':
      return renderReservationsTab(reservations);
    case 'orders':
      return renderOrdersTab(orders);
    case 'unmet_demand':
      return renderUnmetDemandTab(state);
    case 'copilot':
      return renderCopilotTab(state);
    case 'heatmap':
      return renderHeatmapTab(state);
    case 'pos_sync':
      return renderPosSyncTab(activeStore);
    case 'csv_import':
      return renderCsvImportTab(activeStore);
    case 'branches':
      return renderBranchesTab(activeStore);
    default:
      return renderOverviewTab(state, activeStore, products, reservations, orders);
  }
}

function renderOverviewTab(state, activeStore, products, reservations, orders) {
  const totalStock = products.reduce((sum, p) => {
    return sum + p.variants.reduce((vs, v) => vs + Object.values(v.branchStock).reduce((a, b) => a + b, 0), 0);
  }, 0);
  const totalLostRevenue = state.unmetDemands.reduce((sum, u) => sum + u.estimatedLostRevenueEgp, 0);

  return `
    <div class="max-w-5xl space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Store Operations Overview</h1>
          <p class="text-xs text-slate-500 mt-1">Real-time retail pulse for ${escapeHtml(activeStore.name)}</p>
        </div>
        <div class="flex items-center gap-2">
          <button data-action="set-retailer-tab" data-tab="inventory" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50">Edit Stock</button>
          <button data-action="set-retailer-tab" data-tab="unmet_demand" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">View AI Radar</button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Total Units in Stock</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${totalStock}</div>
          <div class="text-[11px] text-emerald-600 font-medium mt-1">Across ${activeStore.branches.length} Cairo branches</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Active Pickup Passes</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${reservations.length}</div>
          <div class="text-[11px] text-indigo-600 font-medium mt-1">Avg. 92% in-store conversion</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Delivery Orders</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1.5">${orders.length}</div>
          <div class="text-[11px] text-slate-500 font-medium mt-1">Express Cairo courier</div>
        </div>
        <div class="p-5 rounded-2xl border border-rose-200 bg-rose-50/30">
          <div class="text-xs font-semibold text-rose-700">AI Detected Lost Sales</div>
          <div class="font-display text-2xl font-bold text-rose-900 mt-1.5">${formatEgp(totalLostRevenue)}</div>
          <div class="text-[11px] text-rose-600 font-semibold mt-1">${state.unmetDemands.length} critical stockout alerts</div>
        </div>
      </div>

      <!-- Quick AI Callout -->
      ${state.unmetDemands.length > 0 ? `
        <div class="p-5 rounded-2xl border border-indigo-200 bg-indigo-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <span class="w-2 h-2 rounded-full bg-rose-500 radar-pulse"></span>
              AI Unmet Demand Opportunity
            </div>
            <p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(state.unmetDemands[0].aiRestockRecommendation)}</p>
          </div>
          <button
            data-action="apply-restock"
            data-unmet-id="${state.unmetDemands[0].id}"
            class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0"
          >
            1-Click Restock (25 Units)
          </button>
        </div>
      ` : ''}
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
          <p class="text-xs text-slate-500 mt-1">Adjust stock levels with +/- buttons; changes reflect live on the Customer Catalog.</p>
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
            <div class="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img src="${escapeHtml(p.imageUrl)}" class="w-10 h-10 rounded-lg object-cover border border-slate-200" alt="" />
                <div>
                  <h3 class="text-sm font-bold text-slate-900">${escapeHtml(p.name)}</h3>
                  <p class="text-[11px] text-slate-500">Base Price: ${formatEgp(p.basePriceEgp)} · Category: ${escapeHtml(p.category)}</p>
                </div>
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
                              <button
                                data-action="adjust-stock"
                                data-product-id="${p.id}"
                                data-variant-id="${v.id}"
                                data-branch-id="${b.id}"
                                data-delta="-1"
                                class="w-6 h-6 rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold"
                              >-</button>
                              <span class="w-6 text-center font-bold ${qty === 0 ? 'text-rose-600' : qty <= 2 ? 'text-amber-600' : 'text-slate-900'}">${qty}</span>
                              <button
                                data-action="adjust-stock"
                                data-product-id="${p.id}"
                                data-variant-id="${v.id}"
                                data-branch-id="${b.id}"
                                data-delta="1"
                                class="w-6 h-6 rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold"
                              >+</button>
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

function renderReservationsTab(reservations) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">QR Pickup Desk</h1>
        <p class="text-xs text-slate-500 mt-1">Verify customer reservation passes and mark items ready or picked up.</p>
      </div>

      <div class="space-y-3">
        ${reservations.length === 0 ? `
          <div class="p-10 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-500">No reservations yet.</div>
        ` : reservations.map(r => `
          <div class="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-center gap-3.5">
              <img src="${escapeHtml(r.productImage)}" class="w-14 h-16 rounded-xl object-cover border border-slate-200" alt="" />
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-900">${escapeHtml(r.code)}</span>
                  <span class="text-xs font-bold text-indigo-600">${escapeHtml(r.status.replace(/_/g, ' ').toUpperCase())}</span>
                </div>
                <div class="text-sm font-bold text-slate-900 mt-1">${escapeHtml(r.productName)} (Size ${escapeHtml(r.size)})</div>
                <div class="text-xs text-slate-500 mt-0.5">${escapeHtml(r.customerName)} · ${escapeHtml(r.customerPhone)} · ${escapeHtml(r.branchName)}</div>
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              ${r.status !== 'ready_for_pickup' && r.status !== 'picked_up' ? `
                <button
                  data-action="update-res-status"
                  data-id="${r.id}"
                  data-status="ready_for_pickup"
                  class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800"
                >Mark Ready</button>
              ` : ''}
              ${r.status !== 'picked_up' ? `
                <button
                  data-action="update-res-status"
                  data-id="${r.id}"
                  data-status="picked_up"
                  class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >Complete Pickup</button>
              ` : `<span class="text-xs font-semibold text-emerald-600 px-3">✓ Collected</span>`}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderOrdersTab(orders) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Delivery Orders & Courier Pipeline</h1>
        <p class="text-xs text-slate-500 mt-1">Prepare local branch orders and hand off to FitFind Express couriers.</p>
      </div>

      <div class="space-y-3">
        ${orders.map(o => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span class="font-mono text-xs font-bold text-slate-900">${escapeHtml(o.orderNumber)}</span>
                <span class="ml-2 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">${escapeHtml(o.status.replace(/_/g, ' '))}</span>
              </div>
              <span class="text-sm font-bold text-slate-900">${formatEgp(o.totalEgp)} (${escapeHtml(o.paymentMethod.replace(/_/g, ' '))})</span>
            </div>

            <div class="text-xs text-slate-600">
              Customer: <strong class="text-slate-900">${escapeHtml(o.customerName)}</strong> · ${escapeHtml(o.deliveryAddress.district)}, ${escapeHtml(o.deliveryAddress.street)}
            </div>

            <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              <button data-action="update-order-status" data-id="${o.id}" data-status="packed" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50">1. Mark Packed</button>
              <button data-action="update-order-status" data-id="${o.id}" data-status="out_for_delivery" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50">2. Hand to Courier</button>
              <button data-action="update-order-status" data-id="${o.id}" data-status="delivered" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">3. Mark Delivered</button>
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
        <span class="text-[10px] font-bold uppercase tracking-wider text-rose-600">FitFind AI Intelligence</span>
        <h1 class="font-display text-2xl font-bold text-slate-900 mt-1">Unmet Demand Radar</h1>
        <p class="text-xs text-slate-500 mt-1">High-intent local searches and AI try-ons that failed due to 0 branch stock.</p>
      </div>

      ${state.unmetDemands.length === 0 ? `
        <div class="p-12 text-center rounded-3xl bg-emerald-50/50 border border-emerald-200 space-y-2">
          <h3 class="text-sm font-bold text-emerald-900">All High-Demand Stockouts Resolved!</h3>
          <p class="text-xs text-emerald-700">Your Cairo branches are optimally stocked for current shopper search volume.</p>
        </div>
      ` : `
        <div class="space-y-4">
          ${state.unmetDemands.map(u => `
            <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold uppercase">${escapeHtml(u.severity)} priority</span>
                    <span class="text-xs font-bold text-slate-500">${escapeHtml(u.neighborhood)}</span>
                  </div>
                  <h3 class="text-base font-bold text-slate-900">${escapeHtml(u.queryOrItem)} · Size ${escapeHtml(u.size)}</h3>
                  <div class="flex items-center gap-4 text-xs text-slate-600 pt-1">
                    <span><strong>${u.searchImpressions}</strong> local searches</span>
                    <span><strong>${u.tryOnAttempts}</strong> AI try-ons</span>
                    <span class="text-rose-600 font-bold">Stock: ${u.currentStock}</span>
                  </div>
                </div>
                <div class="text-left sm:text-right">
                  <div class="text-[11px] text-slate-400">Est. Lost Revenue</div>
                  <div class="font-display text-xl font-bold text-rose-600">${formatEgp(u.estimatedLostRevenueEgp)}</div>
                </div>
              </div>

              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                <strong class="text-slate-900">AI Recommendation:</strong> ${escapeHtml(u.aiRestockRecommendation)}
              </div>

              <div class="flex justify-end">
                <button
                  data-action="apply-restock"
                  data-unmet-id="${u.id}"
                  class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                >
                  Execute AI Restock (+25 Units to ${escapeHtml(u.neighborhood)})
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}

function renderCopilotTab(state) {
  return `
    <div class="max-w-4xl h-[calc(100vh-11rem)] flex flex-col border border-slate-200 rounded-3xl overflow-hidden bg-white">
      <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 class="text-sm font-bold text-slate-900">FitFind Merchant Copilot AI</h2>
          <p class="text-[11px] text-slate-500">Ask about stock rebalancing, Cairo pricing, and weekend forecasts</p>
        </div>
        <span class="badge-clean bg-indigo-50 text-indigo-700 border border-indigo-200">AI Online</span>
      </div>

      <div id="copilot-messages" class="flex-1 overflow-y-auto p-6 space-y-4">
        ${state.copilotMessages.map(m => `
          <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
            <div class="max-w-lg px-4 py-3 rounded-2xl text-xs leading-relaxed ${
              m.role === 'user'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-800 border border-slate-200'
            }">
              ${escapeHtml(m.text)}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Quick Prompts -->
      <div class="px-6 py-2 border-t border-slate-100 flex gap-2 overflow-x-auto bg-slate-50/40">
        <button data-action="copilot-prompt" data-prompt="Where is my biggest stockout right now?" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:border-slate-300 whitespace-nowrap">Where is my biggest stockout?</button>
        <button data-action="copilot-prompt" data-prompt="Should I rebalance stock from New Cairo?" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:border-slate-300 whitespace-nowrap">Rebalance New Cairo stock?</button>
        <button data-action="copilot-prompt" data-prompt="Weekend demand forecast for Nasr City" class="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:border-slate-300 whitespace-nowrap">Nasr City weekend forecast</button>
      </div>

      <form id="copilot-form" class="p-4 border-t border-slate-200 flex gap-2 bg-white">
        <input id="copilot-input" placeholder="Ask FitFind Copilot about your branches..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500" />
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Send</button>
      </form>
    </div>
  `;
}

function renderHeatmapTab() {
  const neighborhoods = [
    { name: 'Nasr City (Citystars)', searches: 842, conversions: '18.4%', topItem: 'Oversized Hoodie (L)' },
    { name: 'New Cairo (5A Waterway)', searches: 690, conversions: '22.1%', topItem: 'Trucker Denim Jacket' },
    { name: 'Heliopolis (Korba)', searches: 512, conversions: '16.8%', topItem: 'Linen Mandarin Shirt' },
    { name: 'Maadi (Degla)', searches: 394, conversions: '15.2%', topItem: 'Parachute Cargo Pants' },
    { name: 'Zamalek (Brazil St)', searches: 280, conversions: '24.5%', topItem: 'Retro Court Sneakers' }
  ];

  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Cairo Neighborhood Demand Heatmap</h1>
        <p class="text-xs text-slate-500 mt-1">Where local shoppers are searching and reserving garments across Greater Cairo.</p>
      </div>

      <div class="grid gap-3">
        ${neighborhoods.map(n => `
          <div class="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 class="text-sm font-bold text-slate-900">${n.name}</h3>
              <p class="text-xs text-slate-500 mt-0.5">Top requested: <strong class="text-slate-700">${n.topItem}</strong></p>
            </div>
            <div class="flex items-center gap-6">
              <div class="text-right">
                <div class="text-[10px] text-slate-400 uppercase font-bold">Weekly Searches</div>
                <div class="font-display text-base font-bold text-slate-900">${n.searches}</div>
              </div>
              <div class="text-right">
                <div class="text-[10px] text-slate-400 uppercase font-bold">Conversion</div>
                <div class="font-display text-base font-bold text-emerald-600">${n.conversions}</div>
              </div>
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
    <div class="max-w-3xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">POS & ERP Webhook Integration</h1>
        <p class="text-xs text-slate-500 mt-1">Keep your branch stock automatically synchronized with FitFind.</p>
      </div>

      <div class="p-6 rounded-2xl border border-slate-200 bg-white space-y-5">
        <div class="flex items-center justify-between">
          <div>
            <span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200">Connected & Healthy</span>
            <h3 class="text-base font-bold text-slate-900 mt-2">${escapeHtml(integ.systemName)}</h3>
            <p class="text-xs text-slate-500 mt-0.5">Mode: ${escapeHtml(integ.syncMode)} · Last synced ${escapeHtml(integ.lastSyncAt)}</p>
          </div>
          <button data-action="sync-pos" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
            Trigger Instant Sync
          </button>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700 space-y-1">
          <div>POST https://api.fitfind.eg/v1/webhooks/inventory/${escapeHtml(activeStore.id)}</div>
          <div class="text-slate-400">Synced SKUs: ${integ.totalSyncedSkus} · Latency: 140ms</div>
        </div>
      </div>
    </div>
  `;
}

function renderCsvImportTab(activeStore) {
  return `
    <div class="max-w-3xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">CSV Catalog Ingest</h1>
        <p class="text-xs text-slate-500 mt-1">Bulk upload new products or seasonal stock sheets for ${escapeHtml(activeStore.name)}.</p>
      </div>

      <div class="p-10 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50/50 text-center space-y-4">
        <div class="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
        </div>
        <div>
          <h3 class="text-sm font-bold text-slate-900">Upload Inventory CSV Sheet</h3>
          <p class="text-xs text-slate-500 mt-1">Or test instantly with our sample Cairo Fall Capsule CSV dataset.</p>
        </div>
        <button data-action="import-sample-csv" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
          Import Sample Fall Capsule (2 New Items)
        </button>
      </div>
    </div>
  `;
}

function renderBranchesTab(activeStore) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Cairo Physical Branches</h1>
        <p class="text-xs text-slate-500 mt-1">Manage pickup hours, delivery fees, and neighborhood coverage.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-4">
        ${activeStore.branches.map(b => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-900">${escapeHtml(b.name)}</h3>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">${escapeHtml(b.neighborhood)}</span>
            </div>
            <p class="text-xs text-slate-500">${escapeHtml(b.address)}</p>
            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
              <div>Hours: <strong class="text-slate-800">${escapeHtml(b.openingHours)}</strong></div>
              <div>Delivery: <strong class="text-slate-800">${b.deliveryAvailable ? `${b.deliveryFeeEgp} EGP (${b.estimatedDeliveryMins}m)` : 'Pickup Only'}</strong></div>
            </div>
          </div>
        `).join('')}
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
    let reply = 'Based on live Cairo branch telemetry, your highest velocity SKU is the Heavyweight Oversized Hoodie. I recommend keeping at least 15 units in Citystars Nasr City before Thursday.';
    if (q.includes('stockout') || q.includes('biggest')) {
      reply = 'Your #1 critical stockout is the Heavyweight Oversized Hoodie (Size L, Pitch Black) in Nasr City: 194 shoppers searched for it with 0 units available, costing ~63,700 EGP. Use the Unmet Demand Radar to restock 25 units in 1 click.';
    } else if (q.includes('rebalance') || q.includes('new cairo')) {
      reply = 'Yes! 5A New Cairo currently holds 8 units of Size S and 3 units of Parachute Pants Size L, while Maadi has 0. Transferring 2 units to Degla Maadi will recover ~18,880 EGP in missed local orders.';
    } else if (q.includes('forecast') || q.includes('weekend')) {
      reply = 'Weekend Forecast (Thu–Sat): Nasr City & Heliopolis hoodie searches are trending +42% due to cooler evening temperatures. Expect 35+ Reserve & Pick Up passes across Citystars.';
    }
    store.setState({
      copilotMessages: [...store.state.copilotMessages, { role: 'assistant', text: reply }]
    });
  }, 450);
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
      description: 'Imported via CSV Catalog Ingest. Breathable fine-gauge knit polo.',
      basePriceEgp: 540,
      rating: 4.9,
      reviewCount: 12,
      imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
      garmentType: 'top',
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
  showToast('CSV Imported', 'New product added to live Customer Catalog!', 'success');
}

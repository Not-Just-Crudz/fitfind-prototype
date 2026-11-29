// FitFind - White-Themed Admin Dashboard with Divided Sidebar
import { formatEgp, escapeHtml } from '../utils.js';

export function renderAdminDashboard(state) {
  const pendingDemos = state.demoRequests.filter(r => r.status === 'pending').length;
  const openDisputes = state.disputes.filter(d => d.status === 'open').length;

  const sidebarSections = [
    {
      title: 'Platform Governance',
      items: [
        { id: 'overview', label: 'Platform Overview', icon: 'grid' },
        { id: 'demos', label: 'Demo & Onboarding', icon: 'inbox', badge: pendingDemos, badgeColor: 'bg-amber-50 text-amber-700 border-amber-200' },
        { id: 'retailers', label: 'Retailer Accounts', icon: 'store' }
      ]
    },
    {
      title: 'Monetization & Billing',
      items: [
        { id: 'subscriptions', label: 'Subscriptions & Plans', icon: 'award' },
        { id: 'commissions', label: 'Commission Ledger', icon: 'dollar' }
      ]
    },
    {
      title: 'Marketplace & Infra',
      items: [
        { id: 'marketplace', label: 'Categories & Featured', icon: 'tag' },
        { id: 'integrations', label: 'Integration Health', icon: 'refresh' },
        { id: 'disputes', label: 'Support & Disputes', icon: 'shield', badge: openDisputes, badgeColor: 'bg-rose-50 text-rose-700 border-rose-200' },
        { id: 'ai_monitoring', label: 'AI & Privacy Monitor', icon: 'sparkles' }
      ]
    }
  ];

  function getIcon(name) {
    const icons = {
      grid: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
      inbox: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>',
      store: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
      award: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
      dollar: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      tag: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>',
      refresh: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
      shield: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      sparkles: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>'
    };
    return `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${icons[name] || icons.grid}</svg>`;
  }

  return `
    <div class="min-h-[calc(100vh-4rem)] bg-white flex flex-col lg:flex-row">
      
      <!-- Divided White Admin Sidebar -->
      <aside class="w-full lg:w-72 lg:shrink-0 bg-slate-50/50 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
        <div class="p-4 space-y-5">
          
          <div class="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Internal Ops</div>
            <div class="text-sm font-bold text-slate-900 mt-0.5">FitFind Admin Console</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Platform Governance & Billing</div>
          </div>

          <nav class="space-y-5">
            ${sidebarSections.map((section, idx) => `
              <div class="${idx > 0 ? 'pt-4 border-t border-slate-200/80' : ''}">
                <div class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  ${escapeHtml(section.title)}
                </div>
                <div class="space-y-0.5">
                  ${section.items.map(item => {
                    const active = state.adminTab === item.id;
                    return `
                      <button
                        data-action="set-admin-tab"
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

        <div class="p-4 border-t border-slate-200 space-y-2">
          <button data-action="reset-demo-data" class="w-full py-2 rounded-xl border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50">
            Reset All Demo Data
          </button>
        </div>
      </aside>

      <!-- Main Admin Workspace -->
      <main class="flex-1 p-6 lg:p-8 bg-white overflow-y-auto">
        ${renderAdminContent(state)}
      </main>
    </div>
  `;
}

function renderAdminContent(state) {
  switch (state.adminTab) {
    case 'overview':
      return renderAdminOverview(state);
    case 'demos':
      return renderAdminDemos(state);
    case 'retailers':
      return renderAdminRetailers(state);
    case 'subscriptions':
      return renderAdminSubscriptions(state);
    case 'commissions':
      return renderAdminCommissions(state);
    case 'marketplace':
      return renderAdminMarketplace(state);
    case 'integrations':
      return renderAdminIntegrations(state);
    case 'disputes':
      return renderAdminDisputes(state);
    case 'ai_monitoring':
      return renderAdminAiMonitoring();
    default:
      return renderAdminOverview(state);
  }
}

function renderAdminOverview(state) {
  const pendingDemos = state.demoRequests.filter(r => r.status === 'pending').length;
  const dueOrPendingComm = state.commissions.filter(c => c.status === 'due' || c.status === 'pending').reduce((s, c) => s + c.commissionAmountEgp, 0);

  return `
    <div class="max-w-5xl space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Platform Overview</h1>
          <p class="text-xs text-slate-500 mt-1">End-to-end health across Cairo retailers, commissions, and AI services.</p>
        </div>
        <button data-action="open-demo-request" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">+ Simulate Demo Request</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Active Retailers</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1">${state.stores.length}</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Pending Demo Requests</div>
          <div class="font-display text-2xl font-bold text-amber-600 mt-1">${pendingDemos}</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Active Commission Pipeline</div>
          <div class="font-display text-2xl font-bold text-indigo-600 mt-1">${formatEgp(dueOrPendingComm)}</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">AI Service Status</div>
          <div class="font-display text-2xl font-bold text-emerald-600 mt-1">99.8% Up</div>
        </div>
      </div>
    </div>
  `;
}

function renderAdminDemos(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="flex items-center justify-between pb-5 border-b border-slate-100">
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">Demo Requests & Controlled Onboarding</h1>
          <p class="text-xs text-slate-500 mt-1">Review requests, verify business during onboarding, and dispatch Owner Invitation tokens.</p>
        </div>
        <button data-action="open-demo-request" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50">+ New Request</button>
      </div>
      <div class="space-y-4">
        ${state.demoRequests.map(req => {
          const statusStyle = req.status === 'approved'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : req.status === 'rejected'
            ? 'bg-rose-50 text-rose-700 border-rose-200'
            : 'bg-amber-50 text-amber-700 border-amber-200';
          return `
            <div class="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="space-y-1.5">
                <div class="flex items-center gap-2.5">
                  <h3 class="text-base font-bold text-slate-900">${escapeHtml(req.businessName)}</h3>
                  <span class="px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase ${statusStyle}">${escapeHtml(req.status)}</span>
                </div>
                <div class="text-xs text-slate-600">
                  Contact: <strong class="text-slate-900">${escapeHtml(req.contactName)}</strong> (${escapeHtml(req.email)}) · Location: <strong class="text-slate-900">${escapeHtml(req.location || (req.cities ? req.cities.join(', ') : 'Cairo'))}</strong> · ${req.branchCount} Branches · POS: ${escapeHtml(req.existingPosErp)}
                </div>
                ${req.inviteToken ? `<div class="inline-block px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-indigo-700">Owner Invite Token: <strong>${escapeHtml(req.inviteToken)}</strong></div>` : ''}
              </div>
              ${req.status === 'pending' ? `
                <div class="flex items-center gap-2 shrink-0">
                  <button data-action="reject-demo" data-id="${req.id}" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Decline</button>
                  <button data-action="approve-demo" data-id="${req.id}" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Verify & Send Owner Invite</button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderAdminRetailers(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Active Retailer Accounts</h1>
        <p class="text-xs text-slate-500 mt-1">Manage verified organizations, branch counts, and marketplace visibility.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        ${state.stores.map(s => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white flex items-center gap-4">
            <img src="${escapeHtml(s.logo)}" class="w-12 h-12 rounded-xl object-cover border border-slate-200" alt="" />
            <div class="flex-1 min-w-0">
              <h3 class="text-sm font-bold text-slate-900 truncate">${escapeHtml(s.name)}</h3>
              <p class="text-xs text-slate-500">${escapeHtml(s.ownerEmail)} · ${s.branches.length} Branches</p>
              <span class="inline-block mt-1.5 badge-clean bg-emerald-50 text-emerald-700">Active</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminSubscriptions(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Subscriptions & Plan Control</h1>
        <p class="text-xs text-slate-500 mt-1">Manage Free Basic Listing vs Paid Pro Growth plans across retailers.</p>
      </div>
      <div class="space-y-3">
        ${state.stores.map(s => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-4">
            <div>
              <h3 class="text-sm font-bold text-slate-900">${escapeHtml(s.name)}</h3>
              <p class="text-xs text-slate-500 mt-0.5">Plan: <strong class="text-indigo-600">${escapeHtml(s.subscription.plan)}</strong> (${formatEgp(s.subscription.priceEgp)}) · Renews: ${escapeHtml(s.subscription.renewsAt)}</p>
            </div>
            <button data-action="toggle-store-sub" data-store-id="${s.id}" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50">
              Toggle Free / Pro
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminCommissions(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Platform Commission Ledger</h1>
        <p class="text-xs text-slate-500 mt-1">Track Pending (14-day return buffer), Due, Settled, and Reversed commissions.</p>
      </div>
      <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase text-slate-400">
            <tr>
              <th class="px-5 py-3">Store & Ref</th>
              <th class="px-4 py-3">Actual Sale</th>
              <th class="px-4 py-3">Commission (8%)</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Admin Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${state.commissions.map(c => `
              <tr>
                <td class="px-5 py-3">
                  <div class="font-bold text-slate-900">${escapeHtml(c.storeName)}</div>
                  <div class="font-mono text-[10px] text-slate-400">${escapeHtml(c.reservationCode)}</div>
                </td>
                <td class="px-4 py-3 font-bold">${formatEgp(c.actualPurchasedEgp)}</td>
                <td class="px-4 py-3 font-bold text-indigo-600">${formatEgp(c.commissionAmountEgp)}</td>
                <td class="px-4 py-3"><span class="badge-clean bg-slate-100 text-slate-700 uppercase">${escapeHtml(c.status)}</span></td>
                <td class="px-4 py-3 flex gap-2">
                  ${c.status !== 'settled' && c.status !== 'reversed' ? `
                    <button data-action="settle-commission" data-id="${c.id}" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold">Settle</button>
                    <button data-action="reverse-commission" data-id="${c.id}" class="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-600 text-[10px] font-bold">Reverse</button>
                  ` : `<span class="text-[11px] text-slate-400">Closed</span>`}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminMarketplace(state) {
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Marketplace Categories & Featured Placements</h1>
        <p class="text-xs text-slate-500 mt-1">Manage active product categories and Pro-tier featured storefronts.</p>
      </div>
      <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
        <h3 class="text-sm font-bold text-slate-900">Featured Stores (Pro Plan)</h3>
        ${state.stores.filter(s => s.subscription.tier === 'pro').map(s => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <span class="font-bold text-slate-900">${escapeHtml(s.name)}</span>
            <span class="text-emerald-600 font-semibold">Featured on Homepage</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminIntegrations(state) {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Inventory Integration Health</h1>
        <p class="text-xs text-slate-500 mt-1">Monitor POS/ERP connectors, CSV ingests, and data validation quality.</p>
      </div>
      <div class="space-y-3">
        ${state.stores.map(s => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-slate-900">${escapeHtml(s.name)} — ${escapeHtml(s.inventoryIntegration.systemName)}</h3>
              <p class="text-xs text-slate-500 mt-0.5">Last Sync: ${escapeHtml(s.inventoryIntegration.lastSyncAt)} · SKUs: ${s.inventoryIntegration.totalSyncedSkus}</p>
            </div>
            <span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200">${escapeHtml(s.inventoryIntegration.status)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminDisputes(state) {
  return `
    <div class="max-w-4xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">Support & Commission Disputes</h1>
        <p class="text-xs text-slate-500 mt-1">Handle escalated customer/retailer reports and return-related commission adjustments.</p>
      </div>
      <div class="space-y-3">
        ${state.disputes.map(d => `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-slate-900">${escapeHtml(d.type)}</span>
                <span class="badge-clean ${d.status === 'resolved' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">${escapeHtml(d.status)}</span>
              </div>
              <p class="text-xs text-slate-600 mt-1">${escapeHtml(d.storeName)} (${escapeHtml(d.reference)}) — ${escapeHtml(d.description)}</p>
            </div>
            ${d.status === 'open' ? `
              <button data-action="resolve-dispute" data-id="${d.id}" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold shrink-0">Resolve & Adjust</button>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminAiMonitoring() {
  return `
    <div class="max-w-5xl space-y-6">
      <div class="pb-5 border-b border-slate-100">
        <h1 class="font-display text-2xl font-bold text-slate-900">AI Infrastructure & Privacy Monitoring</h1>
        <p class="text-xs text-slate-500 mt-1">Track Virtual Try-On, Visual Search, and strict multi-tenant data isolation.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Virtual Try-On Latency</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1">1.2s avg</div>
          <div class="text-[11px] text-emerald-600 mt-1">Auto-delete user photos: Enabled (24h)</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Visual Search Embeddings</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1">100% Indexed</div>
          <div class="text-[11px] text-slate-500 mt-1">0 processing errors</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Retail Assistant Isolation</div>
          <div class="font-display text-2xl font-bold text-emerald-600 mt-1">Verified</div>
          <div class="text-[11px] text-slate-500 mt-1">Zero cross-tenant leakage</div>
        </div>
      </div>
    </div>
  `;
}

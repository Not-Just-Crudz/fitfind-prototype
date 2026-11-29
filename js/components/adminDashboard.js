// FitFind - Admin Console & Retailer Onboarding Approvals
import { escapeHtml } from '../utils.js';

export function renderAdminDashboard(state) {
  const pendingCount = state.demoRequests.filter(r => r.status === 'pending').length;

  return `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Platform Governance</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">FitFind Admin Console</h1>
          <p class="text-xs text-slate-500 mt-1">Review retailer demo requests, provision organizations, and issue owner invite tokens.</p>
        </div>
        <div class="flex items-center gap-3">
          <button data-action="open-demo-request" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50">+ Simulate New Demo Request</button>
          <button data-action="reset-demo-data" class="px-4 py-2 rounded-xl border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50">Reset Demo Data</button>
        </div>
      </div>

      <!-- Platform Summary -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Active Cairo Retailers</div>
          <div class="font-display text-2xl font-bold text-slate-900 mt-1">${state.stores.length}</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Pending Onboarding Requests</div>
          <div class="font-display text-2xl font-bold text-amber-600 mt-1">${pendingCount}</div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white">
          <div class="text-xs font-semibold text-slate-500">Total Live SKUs</div>
          <div class="font-display text-2xl font-bold text-emerald-600 mt-1">${state.products.length}</div>
        </div>
      </div>

      <!-- Demo Requests List -->
      <div class="space-y-4">
        <h2 class="text-sm font-bold text-slate-900">Retailer Demo & Onboarding Queue</h2>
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
                  Contact: <strong class="text-slate-900">${escapeHtml(req.contactName)}</strong> (${escapeHtml(req.email)}) · ${req.branchCount} Branches · POS: ${escapeHtml(req.existingPosErp)}
                </div>
                ${req.notes ? `<p class="text-[11px] text-slate-500">${escapeHtml(req.notes)}</p>` : ''}
                ${req.inviteToken ? `
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-indigo-700 mt-1">
                    Invite Token: <strong>${escapeHtml(req.inviteToken)}</strong>
                  </div>
                ` : ''}
              </div>

              ${req.status === 'pending' ? `
                <div class="flex items-center gap-2 shrink-0">
                  <button data-action="reject-demo" data-id="${req.id}" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Decline</button>
                  <button data-action="approve-demo" data-id="${req.id}" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Approve & Issue Token</button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

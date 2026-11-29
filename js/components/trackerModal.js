// FitFind - Live Passes & Order Tracker Modal
import { formatEgp, escapeHtml, generateQrSvg } from '../utils.js';

export function renderTrackerModal(state) {
  if (!state.activeTracker) return '';

  const reservations = state.reservations;
  const orders = state.orders;

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-tracker">
      <div class="modal-content bg-white rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-base font-bold text-slate-900">Your Active Passes & Deliveries</h3>
            <p class="text-[11px] text-slate-500">Live updates synced from Cairo store branches</p>
          </div>
          <button data-action="close-tracker" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="overflow-y-auto p-6 space-y-6">
          
          <!-- Reservations Section -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">In-Store Pickup Reservations (${reservations.length})</h4>
            ${reservations.map(res => {
              const statusColor = res.status === 'picked_up' ? 'bg-slate-100 text-slate-600' : res.status === 'ready_for_pickup' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200';
              return `
                <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div class="flex items-center gap-3.5">
                    <img src="${escapeHtml(res.productImage)}" class="w-14 h-16 rounded-xl object-cover bg-white border border-slate-200" alt="" />
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="font-mono text-xs font-bold text-slate-900">${escapeHtml(res.code)}</span>
                        <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${statusColor}">${escapeHtml(res.status.replace(/_/g, ' '))}</span>
                      </div>
                      <div class="text-xs font-bold text-slate-900 mt-1">${escapeHtml(res.productName)} (Size ${escapeHtml(res.size)})</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(res.branchName)} · ${escapeHtml(res.pickupDate)} ${escapeHtml(res.pickupTimeSlot)}</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-3 self-end sm:self-center">
                    ${generateQrSvg(res.code, 68)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Orders Section -->
          <div class="space-y-3 pt-4 border-t border-slate-100">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Courier Delivery Orders (${orders.length})</h4>
            ${orders.map(ord => {
              const steps = ['placed', 'packed', 'out_for_delivery', 'delivered'];
              const currentIdx = Math.max(0, steps.indexOf(ord.status));
              return `
                <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <span class="font-mono text-xs font-bold text-slate-900">${escapeHtml(ord.orderNumber)}</span>
                      <span class="text-[11px] text-slate-500 ml-2">· ${escapeHtml(ord.storeName)}</span>
                    </div>
                    <span class="text-xs font-bold text-slate-900">${formatEgp(ord.totalEgp)}</span>
                  </div>

                  <!-- Progress Timeline -->
                  <div class="grid grid-cols-4 gap-2 text-center">
                    ${['Placed', 'Packed', 'En Route', 'Delivered'].map((lbl, idx) => {
                      const done = idx <= currentIdx;
                      return `
                        <div class="space-y-1.5">
                          <div class="h-1.5 rounded-full ${done ? 'bg-emerald-500' : 'bg-slate-200'}"></div>
                          <div class="text-[10px] font-semibold ${done ? 'text-slate-900' : 'text-slate-400'}">${lbl}</div>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <div class="flex items-center justify-between text-[11px] text-slate-600 bg-slate-50 px-3.5 py-2 rounded-xl">
                    <span>Courier: <strong class="text-slate-900">${escapeHtml(ord.courierName)}</strong></span>
                    <span class="font-semibold text-emerald-700">ETA: ${escapeHtml(ord.estimatedArrival)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

        </div>
      </div>
    </div>
  `;
}

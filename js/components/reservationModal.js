// FitFind - Journey A: Reserve & Pick Up Modal
import { store } from '../store.js';
import { formatEgp, escapeHtml, generateQrSvg } from '../utils.js';

let createdReservation = null;

export function resetReservationModal() {
  createdReservation = null;
}

export function renderReservationModal(state) {
  if (!state.reservationContext) return '';
  const { productId, variantId, branchId } = state.reservationContext;
  const product = store.getProductById(productId);
  const info = store.getBranchById(branchId);
  if (!product || !info) return '';

  const variant = product.variants.find(v => v.id === variantId) || product.variants[0];
  const price = variant.branchPriceEgp[branchId] ?? product.basePriceEgp;

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-reservation-modal">
      <div class="modal-content bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200" onclick="event.stopPropagation()">
        
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Journey A · Reserve & Pick Up</span>
            <h3 class="text-base font-bold text-slate-900">${createdReservation ? 'Pickup Pass Ready' : 'Hold Item in Store'}</h3>
          </div>
          <button data-action="close-reservation-modal" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        ${createdReservation ? `
          <div class="p-6 text-center space-y-5">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              Reserved for 24 Hours · No Payment Needed
            </div>

            <div class="flex flex-col items-center justify-center py-2">
              ${generateQrSvg(createdReservation.code, 168)}
              <div class="mt-3 font-mono text-lg font-bold tracking-widest text-slate-900 bg-slate-100 px-4 py-1.5 rounded-xl border border-slate-200">
                ${escapeHtml(createdReservation.code)}
              </div>
              <p class="text-[11px] text-slate-500 mt-1.5">Show this QR pass at the cashier desk to collect your item</p>
            </div>

            <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-left space-y-2 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-500">Branch:</span>
                <span class="font-bold text-slate-900">${escapeHtml(createdReservation.branchName)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Address:</span>
                <span class="font-medium text-slate-700 text-right max-w-[230px]">${escapeHtml(createdReservation.branchAddress)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Pickup Slot:</span>
                <span class="font-bold text-indigo-600">${escapeHtml(createdReservation.pickupDate)} · ${escapeHtml(createdReservation.pickupTimeSlot)}</span>
              </div>
              <div class="flex justify-between pt-1.5 border-t border-slate-200">
                <span class="text-slate-500">Pay in Store:</span>
                <span class="font-bold text-slate-900">${formatEgp(createdReservation.priceEgp)}</span>
              </div>
            </div>

            <div class="flex gap-2.5">
              <button data-action="open-tracker" class="flex-1 py-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">
                View Active Passes
              </button>
              <button data-action="close-reservation-modal" class="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50">
                Done
              </button>
            </div>
          </div>
        ` : `
          <form id="reservation-form" class="p-6 space-y-4">
            <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <img src="${escapeHtml(product.imageUrl)}" class="w-14 h-16 rounded-xl object-cover bg-white border border-slate-200" alt="" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(product.name)}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">Size ${escapeHtml(variant.size)} · ${escapeHtml(variant.colorName)}</div>
                <div class="text-xs font-bold text-indigo-600 mt-1">${escapeHtml(info.branch.name)} (${escapeHtml(info.branch.neighborhood)}) · ${formatEgp(price)}</div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-700 mb-1">Pickup Date</label>
                <select name="pickupDate" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500">
                  <option value="Today">Today (Ready in ${info.branch.pickupReadyMins}m)</option>
                  <option value="Tomorrow">Tomorrow</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-700 mb-1">Time Slot</label>
                <select name="pickupTimeSlot" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500">
                  <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
                  <option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM</option>
                  <option value="6:00 PM - 8:00 PM" selected>6:00 PM - 8:00 PM</option>
                  <option value="8:00 PM - 10:30 PM">8:00 PM - 10:30 PM</option>
                </select>
              </div>
            </div>

            <div class="space-y-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-700 mb-1">Your Full Name</label>
                <input name="customerName" required value="Omar Khaled" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input name="customerPhone" required value="+20 100 554 3322" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-700 mb-1">Email</label>
                  <input name="customerEmail" type="email" required value="omar@cairo.eg" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-800">
              Free 24-hour reservation. Try it on in-store before paying at checkout.
            </div>

            <button type="submit" class="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors">
              Generate QR Pickup Pass
            </button>
          </form>
        `}
      </div>
    </div>
  `;
}

export function bindReservationEvents(root) {
  const form = root.querySelector('#reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const { productId, variantId, branchId } = store.state.reservationContext;
      const product = store.getProductById(productId);
      if (!product) return;

      createdReservation = store.createReservation({
        product,
        variantId,
        branchId,
        customerName: fd.get('customerName'),
        customerPhone: fd.get('customerPhone'),
        customerEmail: fd.get('customerEmail'),
        pickupDate: fd.get('pickupDate'),
        pickupTimeSlot: fd.get('pickupTimeSlot')
      });
      store.notify();
    });
  }
}

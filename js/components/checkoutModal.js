// FitFind - Cart Drawer & Journey B: Order & Deliver Checkout Modal
import { store } from '../store.js';
import { CAIRO_NEIGHBORHOODS } from '../data.js';
import { formatEgp, escapeHtml } from '../utils.js';

export function renderCartDrawer(state) {
  if (!state.isCartOpen) return '';

  const subtotal = state.cart.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0);

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex justify-end" data-action="close-cart">
      <div class="bg-white w-full max-w-md h-full shadow-2xl border-l border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-base font-bold text-slate-900">Your Shopping Bag</h3>
            <p class="text-[11px] text-slate-500">${state.cart.length} item(s) ready for local courier delivery</p>
          </div>
          <button data-action="close-cart" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-6 space-y-4">
          ${state.cart.length === 0 ? `
            <div class="text-center py-20 space-y-3">
              <div class="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              </div>
              <p class="text-xs font-semibold text-slate-900">Your bag is empty</p>
              <p class="text-[11px] text-slate-500">Add items from nearby Cairo branches for express delivery.</p>
            </div>
          ` : state.cart.map(item => `
            <div class="flex gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50">
              <img src="${escapeHtml(item.productImage)}" class="w-16 h-20 rounded-xl object-cover bg-white border border-slate-200" alt="" />
              <div class="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <h4 class="text-xs font-bold text-slate-900 truncate">${escapeHtml(item.productName)}</h4>
                    <button
                      data-action="remove-cart-item"
                      data-variant-id="${item.variantId}"
                      data-branch-id="${item.branchId}"
                      class="text-slate-400 hover:text-rose-600 p-0.5"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </div>
                  <p class="text-[11px] text-slate-500 mt-0.5">Size ${escapeHtml(item.size)} · ${escapeHtml(item.colorName)}</p>
                  <p class="text-[10px] font-semibold text-indigo-600 mt-0.5">From ${escapeHtml(item.branchName)}</p>
                </div>
                <div class="flex items-center justify-between pt-2">
                  <span class="text-xs text-slate-500">Qty: <strong class="text-slate-900">${item.quantity}</strong></span>
                  <span class="text-xs font-bold text-slate-900">${formatEgp(item.priceEgp * item.quantity)}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        ${state.cart.length > 0 ? `
          <div class="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-500">Subtotal</span>
              <span class="font-bold text-slate-900 text-sm">${formatEgp(subtotal)}</span>
            </div>
            <button
              data-action="open-checkout"
              class="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              Checkout for Same-Day Delivery
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function renderCheckoutModal(state) {
  if (!state.isCheckoutOpen || state.cart.length === 0) return '';

  const subtotal = state.cart.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0);
  const firstItem = state.cart[0];
  const info = store.getBranchById(firstItem.branchId);
  const deliveryFee = info?.branch.deliveryFeeEgp || 35;
  const total = subtotal + deliveryFee;

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-checkout">
      <div class="modal-content bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Journey B · Order & Deliver</span>
            <h3 class="text-base font-bold text-slate-900">Express Cairo Checkout</h3>
          </div>
          <button data-action="close-checkout" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="checkout-form" class="overflow-y-auto p-6 space-y-5">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Recipient Name</label>
              <input name="customerName" required value="Salma El-Kadi" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Phone Number</label>
              <input name="customerPhone" required value="+20 112 334 5566" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
          </div>

          <div class="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h4 class="text-xs font-bold text-slate-900">Cairo Delivery Address</h4>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">District</label>
                <select name="district" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">
                  ${CAIRO_NEIGHBORHOODS.map(n => `
                    <option value="${escapeHtml(n)}" ${state.customerNeighborhood === n ? 'selected' : ''}>${escapeHtml(n)}</option>
                  `).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Street Name</label>
                <input name="street" required value="14 Abbas El-Akkad St" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Building No.</label>
                <input name="building" required value="Bldg 14" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Floor / Apt</label>
                <input name="apartment" required value="Floor 3, Apt 8" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />
              </div>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-xs font-bold text-slate-900">Payment Method</label>
            <div class="grid grid-cols-3 gap-2.5">
              <label class="p-3 rounded-xl border border-slate-200 bg-white cursor-pointer flex flex-col gap-1 has-[:checked]:border-slate-900 has-[:checked]:bg-slate-50">
                <input type="radio" name="paymentMethod" value="cash_on_delivery" checked class="sr-only" />
                <span class="text-xs font-bold text-slate-900">Cash (COD)</span>
                <span class="text-[10px] text-slate-500">Pay rider in cash</span>
              </label>
              <label class="p-3 rounded-xl border border-slate-200 bg-white cursor-pointer flex flex-col gap-1 has-[:checked]:border-slate-900 has-[:checked]:bg-slate-50">
                <input type="radio" name="paymentMethod" value="card_on_delivery" class="sr-only" />
                <span class="text-xs font-bold text-slate-900">Card POS</span>
                <span class="text-[10px] text-slate-500">Card at door</span>
              </label>
              <label class="p-3 rounded-xl border border-slate-200 bg-white cursor-pointer flex flex-col gap-1 has-[:checked]:border-slate-900 has-[:checked]:bg-slate-50">
                <input type="radio" name="paymentMethod" value="online_card" class="sr-only" />
                <span class="text-xs font-bold text-slate-900">Online Pay</span>
                <span class="text-[10px] text-slate-500">Visa / Meeza</span>
              </label>
            </div>
          </div>

          <div class="border-t border-slate-100 pt-4 space-y-2 text-xs">
            <div class="flex justify-between text-slate-500">
              <span>Items Subtotal</span>
              <span>${formatEgp(subtotal)}</span>
            </div>
            <div class="flex justify-between text-slate-500">
              <span>FitFind Express Courier (${escapeHtml(firstItem.branchName)})</span>
              <span>${formatEgp(deliveryFee)}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-100">
              <span>Total Due</span>
              <span>${formatEgp(total)}</span>
            </div>
          </div>

          <button type="submit" class="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors">
            Place Express Delivery Order (${formatEgp(total)})
          </button>
        </form>
      </div>
    </div>
  `;
}

export function bindCheckoutEvents(root) {
  const form = root.querySelector('#checkout-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const order = store.createOrder({
        customerName: fd.get('customerName'),
        customerPhone: fd.get('customerPhone'),
        deliveryAddress: {
          district: fd.get('district'),
          street: fd.get('street'),
          building: fd.get('building'),
          apartment: fd.get('apartment')
        },
        paymentMethod: fd.get('paymentMethod')
      });
      if (order) {
        store.setState({
          isCheckoutOpen: false,
          activeTracker: { type: 'order', id: order.id }
        });
      }
    });
  }
}

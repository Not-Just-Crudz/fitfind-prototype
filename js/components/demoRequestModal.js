// FitFind - Retailer Request Demo Modal
import { store } from '../store.js';

export function renderDemoRequestModal(state) {
  if (!state.isDemoRequestOpen) return '';

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-demo-request">
      <div class="modal-content bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Partner with FitFind</span>
            <h3 class="text-base font-bold text-slate-900">Request a Retailer Onboarding Demo</h3>
          </div>
          <button data-action="close-demo-request" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="demo-request-form" class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Brand / Store Name</label>
              <input name="businessName" required placeholder="e.g. Zamalek Knitwear" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Contact Name</label>
              <input name="contactName" required placeholder="Your full name" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Work Email</label>
              <input name="email" type="email" required placeholder="owner@brand.eg" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Phone</label>
              <input name="phone" required placeholder="+20 10..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">City / Area (Location)</label>
              <input name="location" required placeholder="e.g. Nasr City, Cairo" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Product Category</label>
              <select name="productCategory" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">
                <option value="Streetwear & Casual">Streetwear & Casual</option>
                <option value="Men's & Women's Essentials">Men's & Women's Essentials</option>
                <option value="Footwear & Accessories">Footwear & Accessories</option>
                <option value="Formal & Tailored">Formal & Tailored</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Number of Branches</label>
              <input name="branchCount" type="number" min="1" value="3" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Existing POS / Inventory</label>
              <select name="existingPosErp" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">
                <option value="Odoo ERP">Odoo ERP</option>
                <option value="Shopify POS">Shopify POS</option>
                <option value="Excel / CSV Sheets">Excel / CSV Sheets</option>
                <option value="Custom POS">Custom POS</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Goals / Notes</label>
            <textarea name="notes" rows="2" placeholder="Tell us about your branches and delivery coverage..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"></textarea>
          </div>

          <button type="submit" class="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors">
            Submit Demo Request
          </button>
        </form>
      </div>
    </div>
  `;
}

export function bindDemoRequestEvents(root) {
  const form = root.querySelector('#demo-request-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const location = fd.get('location') || 'Cairo';
      store.submitDemoRequest({
        businessName: fd.get('businessName'),
        contactName: fd.get('contactName'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        businessType: fd.get('productCategory') || 'Local Fashion Retailer',
        branchCount: Number(fd.get('branchCount')) || 1,
        location,
        cities: [location],
        existingPosErp: fd.get('existingPosErp'),
        supportsDelivery: true,
        notes: fd.get('notes') || ''
      });
      store.setState({ isDemoRequestOpen: false });
    });
  }
}

// FitFind - Customer Sign-Up & First-Time Preferences Pop-Up Modal
import { store } from '../store.js';
import { CAIRO_NEIGHBORHOODS } from '../data.js';
import { escapeHtml } from '../utils.js';

export function renderAuthModal(state) {
  if (!state.isAuthModalOpen) return '';

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-auth-modal">
      <div class="modal-content bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Customer Account</span>
            <h3 class="text-base font-bold text-slate-900">Create Your FitFind Account</h3>
          </div>
          <button data-action="close-auth-modal" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="customer-signup-form" class="p-6 space-y-4">
          <p class="text-xs text-slate-500">Sign up once to reserve items, track QR passes, and get AI recommendations tailored to your style.</p>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">First Name</label>
              <input name="firstName" required placeholder="e.g. Omar" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Last Name</label>
              <input name="lastName" required placeholder="e.g. Khaled" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Email Address</label>
            <input name="email" type="email" required placeholder="omar@cairo.eg" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Mobile Number</label>
            <input name="phone" required placeholder="+20 100 554 3322" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>

          <button type="submit" class="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors">
            Create Account & Set Preferences →
          </button>
        </form>
      </div>
    </div>
  `;
}

export function renderPreferencesModal(state) {
  if (!state.isPreferencesModalOpen) return '';

  const prefs = state.customerUser?.preferences || {
    categories: ['hoodies', 't-shirts'],
    sizes: ['M', 'L'],
    styles: ['Streetwear & Oversized'],
    neighborhood: state.customerNeighborhood || 'Nasr City',
    maxBudgetEgp: 1000
  };

  const categoryOptions = [
    { id: 'hoodies', label: 'Hoodies & Sweatshirts' },
    { id: 't-shirts', label: 'T-Shirts & Shirts' },
    { id: 'pants', label: 'Pants & Cargo' },
    { id: 'jackets', label: 'Jackets & Outerwear' },
    { id: 'shoes', label: 'Sneakers & Footwear' }
  ];

  const styleOptions = [
    'Streetwear & Oversized',
    'Minimalist Essentials',
    'Smart Casual',
    'Vintage & Denim',
    'Athleisure'
  ];

  const sizeOptions = ['S', 'M', 'L', 'XL'];

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-preferences-modal">
      <div class="modal-content bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Welcome to FitFind</span>
            <h3 class="text-base font-bold text-slate-900">Tell Us Your Style & Fit Preferences</h3>
          </div>
          <button data-action="close-preferences-modal" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form id="customer-preferences-form" class="overflow-y-auto p-6 space-y-6">
          <p class="text-xs text-slate-500 leading-relaxed">
            Help our AI tailor your local Cairo discovery feed, branch availability alerts, and size recommendations.
          </p>

          <!-- 1. Preferred Categories -->
          <div class="space-y-2.5">
            <label class="block text-xs font-bold text-slate-900">1. What do you shop for most?</label>
            <div class="flex flex-wrap gap-2">
              ${categoryOptions.map(cat => {
                const checked = prefs.categories.includes(cat.id);
                return `
                  <label class="cursor-pointer">
                    <input type="checkbox" name="categories" value="${cat.id}" ${checked ? 'checked' : ''} class="peer sr-only" />
                    <span class="inline-block px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all border-slate-200 bg-white text-slate-600 peer-checked:bg-slate-900 peer-checked:text-white peer-checked:border-slate-900">
                      ${escapeHtml(cat.label)}
                    </span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 2. Usual Sizes -->
          <div class="space-y-2.5">
            <label class="block text-xs font-bold text-slate-900">2. Your Usual Sizes</label>
            <div class="flex flex-wrap gap-2">
              ${sizeOptions.map(sz => {
                const checked = prefs.sizes.includes(sz);
                return `
                  <label class="cursor-pointer">
                    <input type="checkbox" name="sizes" value="${sz}" ${checked ? 'checked' : ''} class="peer sr-only" />
                    <span class="inline-block w-12 text-center py-2 rounded-xl border text-xs font-bold transition-all border-slate-200 bg-white text-slate-600 peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600">
                      ${sz}
                    </span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 3. Style Vibes -->
          <div class="space-y-2.5">
            <label class="block text-xs font-bold text-slate-900">3. Preferred Style</label>
            <div class="flex flex-wrap gap-2">
              ${styleOptions.map(st => {
                const checked = prefs.styles.includes(st);
                return `
                  <label class="cursor-pointer">
                    <input type="checkbox" name="styles" value="${escapeHtml(st)}" ${checked ? 'checked' : ''} class="peer sr-only" />
                    <span class="inline-block px-3 py-1.5 rounded-full border text-xs font-semibold transition-all border-slate-200 bg-slate-50 text-slate-600 peer-checked:bg-slate-900 peer-checked:text-white peer-checked:border-slate-900">
                      ${escapeHtml(st)}
                    </span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 4. Preferred Cairo Area & Budget -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label class="block text-xs font-bold text-slate-900 mb-1.5">4. Home / Frequent Cairo Area</label>
              <select name="neighborhood" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800">
                ${CAIRO_NEIGHBORHOODS.map(n => `
                  <option value="${escapeHtml(n)}" ${prefs.neighborhood === n ? 'selected' : ''}>${escapeHtml(n)}</option>
                `).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-900 mb-1.5">5. Typical Item Budget</label>
              <select name="maxBudgetEgp" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800">
                <option value="500" ${prefs.maxBudgetEgp === 500 ? 'selected' : ''}>Up to 500 EGP</option>
                <option value="1000" ${prefs.maxBudgetEgp === 1000 ? 'selected' : ''}>Up to 1,000 EGP</option>
                <option value="1500" ${prefs.maxBudgetEgp === 1500 ? 'selected' : ''}>All Prices (Up to 1,500+ EGP)</option>
              </select>
            </div>
          </div>

          <div class="flex items-center gap-3 pt-2">
            <button type="submit" class="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors">
              Save Preferences & Personalize Feed
            </button>
            <button type="button" data-action="close-preferences-modal" class="px-4 py-3.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50">
              Skip
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function bindAuthAndPrefsEvents(root) {
  const signupForm = root.querySelector('#customer-signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(signupForm);
      store.registerCustomer({
        name: `${fd.get('firstName')} ${fd.get('lastName')}`.trim(),
        email: fd.get('email'),
        phone: fd.get('phone')
      });
    });
  }

  const prefsForm = root.querySelector('#customer-preferences-form');
  if (prefsForm) {
    prefsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(prefsForm);
      const categories = fd.getAll('categories');
      const sizes = fd.getAll('sizes');
      const styles = fd.getAll('styles');
      const neighborhood = fd.get('neighborhood');
      const maxBudgetEgp = Number(fd.get('maxBudgetEgp')) || 1500;

      store.saveCustomerPreferences({
        categories: categories.length ? categories : ['hoodies', 't-shirts'],
        sizes: sizes.length ? sizes : ['M', 'L'],
        styles: styles.length ? styles : ['Streetwear & Oversized'],
        neighborhood,
        maxBudgetEgp
      });
    });
  }
}

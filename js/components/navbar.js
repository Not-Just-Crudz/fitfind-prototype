// FitFind - Minimalist White Navbar Component
import { store } from '../store.js';
import { CAIRO_NEIGHBORHOODS } from '../data.js';
import { escapeHtml } from '../utils.js';

export function renderNavbar(state) {
  const unreadCount = state.notifications.filter(n => !n.read).length;
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const activeOrdersAndRes = state.reservations.length + state.orders.length;

  const navItems = [
    { id: 'landing', label: 'Overview' },
    { id: 'customer', label: 'Shop Local' },
    { id: 'retailer', label: 'Retailer Portal' },
    { id: 'admin', label: 'Admin' }
  ];

  return `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        <!-- Logo -->
        <div class="flex items-center gap-3 cursor-pointer" data-action="set-persona" data-persona="landing">
          <div class="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-1.5">
              <span class="font-display font-bold text-lg tracking-tight text-slate-900">FitFind</span>
              <span class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">Cairo</span>
            </div>
            <p class="text-[11px] text-slate-500 hidden sm:block -mt-0.5">AI Local Fashion Marketplace</p>
          </div>
        </div>

        <!-- Persona Switcher -->
        <nav class="hidden md:flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200/70">
          ${navItems.map(item => {
            const active = state.persona === item.id;
            return `
              <button
                data-action="set-persona"
                data-persona="${item.id}"
                class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }"
              >
                ${item.label}
              </button>
            `;
          }).join('')}
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2 sm:gap-3">
          <!-- Neighborhood Selector -->
          <div class="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <svg class="w-3.5 h-3.5 text-indigo-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <select
              id="neighborhood-select"
              class="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer pr-1"
            >
              ${CAIRO_NEIGHBORHOODS.map(n => `
                <option value="${escapeHtml(n)}" ${state.customerNeighborhood === n ? 'selected' : ''}>${escapeHtml(n)}</option>
              `).join('')}
            </select>
          </div>

          <!-- Active Passes & Orders Tracker -->
          <button
            data-action="open-tracker"
            class="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
            title="Track Reservations & Orders"
          >
            <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
            </svg>
            <span class="hidden lg:inline">Passes</span>
            <span class="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[10px] font-bold">${activeOrdersAndRes}</span>
          </button>

          <!-- Cart Button -->
          <button
            data-action="toggle-cart"
            class="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors"
            title="Shopping Bag"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            ${cartCount > 0 ? `
              <span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                ${cartCount}
              </span>
            ` : ''}
          </button>

          <!-- Notifications Bell -->
          <div class="relative">
            <button
              data-action="toggle-notifications"
              class="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors"
              title="Notifications"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
              ${unreadCount > 0 ? `
                <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
              ` : ''}
            </button>

            ${state.isNotificationsOpen ? renderNotificationsDropdown(state) : ''}
          </div>

          <!-- Customer Account / Sign Up -->
          ${state.customerUser ? `
            <div class="flex items-center gap-1.5">
              <button
                data-action="open-preferences-modal"
                class="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 text-xs font-semibold text-indigo-700 transition-colors"
                title="Edit Style Preferences"
              >
                ${escapeHtml(state.customerUser.name.split(' ')[0])} · Prefs
              </button>
              <button
                data-action="sign-out-customer"
                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 text-xs"
                title="Sign Out"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
              </button>
            </div>
          ` : `
            <button
              data-action="open-auth-modal"
              class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
            >
              Sign Up
            </button>
          `}
        </div>
      </div>

      <!-- Mobile Persona Bar -->
      <div class="md:hidden border-t border-slate-100 px-3 py-2 flex items-center gap-1 overflow-x-auto bg-slate-50">
        ${navItems.map(item => {
          const active = state.persona === item.id;
          return `
            <button
              data-action="set-persona"
              data-persona="${item.id}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                active ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600'
              }"
            >
              ${item.label}
            </button>
          `;
        }).join('')}
      </div>
    </header>
  `;
}

function renderNotificationsDropdown(state) {
  return `
    <div class="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl z-50 overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <span class="text-xs font-bold text-slate-900">Activity & Alerts</span>
        <button data-action="clear-notifications" class="text-[11px] font-medium text-slate-400 hover:text-slate-700">Clear all</button>
      </div>
      <div class="max-h-72 overflow-y-auto divide-y divide-slate-100">
        ${state.notifications.length === 0 ? `
          <div class="p-6 text-center text-xs text-slate-400">No new notifications</div>
        ` : state.notifications.map(n => `
          <div class="p-3.5 hover:bg-slate-50 transition-colors cursor-pointer ${n.read ? 'opacity-65' : ''}" data-action="read-notification" data-id="${n.id}">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-900">${escapeHtml(n.title)}</span>
              <span class="text-[10px] text-slate-400">${escapeHtml(n.timestamp)}</span>
            </div>
            <p class="text-[11px] text-slate-600 mt-1 leading-relaxed">${escapeHtml(n.message)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function bindNavbarEvents(root) {
  const select = root.querySelector('#neighborhood-select');
  if (select) {
    select.addEventListener('change', (e) => {
      store.setState({ customerNeighborhood: e.target.value });
    });
  }
}

// FitFind - Minimalist White Landing Page
export function renderLanding() {
  return `
    <div class="bg-white">
      <!-- Hero Section -->
      <section class="relative overflow-hidden border-b border-slate-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div class="grid lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-7 space-y-8">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                Live across Nasr City, New Cairo, Maadi, Heliopolis & Zamalek
              </div>

              <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08]">
                Local fashion discovery,<br/>
                <span class="text-indigo-600">AI try-on</span> & instant stock.
              </h1>

              <p class="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                FitFind connects Cairo shoppers with nearby clothing boutiques in real time. Compare branch prices, virtually try on outfits before visiting, and choose between <strong class="text-slate-900">Reserve & Pick Up</strong> or <strong class="text-slate-900">Order & Deliver</strong>.
              </p>

              <!-- Dual CTAs -->
              <div class="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  data-action="set-persona"
                  data-persona="customer"
                  class="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <span>Browse Local Catalog</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </button>

                <button
                  data-action="set-persona"
                  data-persona="retailer"
                  class="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-semibold text-sm transition-all flex items-center gap-2"
                >
                  <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  <span>Retailer Dashboard</span>
                </button>

                <button
                  data-action="open-demo-request"
                  class="px-5 py-3.5 rounded-xl text-slate-600 hover:text-slate-900 font-semibold text-sm transition-colors"
                >
                  Request a Store Demo →
                </button>
              </div>

              <!-- Stats Strip -->
              <div class="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100 max-w-lg">
                <div>
                  <div class="font-display text-2xl font-bold text-slate-900">45+</div>
                  <div class="text-xs text-slate-500 mt-0.5">Cairo Boutiques</div>
                </div>
                <div>
                  <div class="font-display text-2xl font-bold text-slate-900">35 min</div>
                  <div class="text-xs text-slate-500 mt-0.5">Express Delivery</div>
                </div>
                <div>
                  <div class="font-display text-2xl font-bold text-slate-900">98%</div>
                  <div class="text-xs text-slate-500 mt-0.5">AI Fit Accuracy</div>
                </div>
              </div>
            </div>

            <!-- Right Showcase Card -->
            <div class="lg:col-span-5">
              <div class="bg-slate-50 rounded-3xl p-6 border border-slate-200/80 space-y-5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Live Platform Preview</span>
                  <span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live Sync
                  </span>
                </div>

                <!-- Sample Product Preview -->
                <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex gap-4 items-center">
                  <img
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=300&q=80"
                    alt="Oversized Hoodie"
                    class="w-20 h-24 object-cover rounded-xl bg-slate-100"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-[11px] font-semibold text-indigo-600">Urban Cairo Apparel</div>
                    <h3 class="text-sm font-bold text-slate-900 truncate mt-0.5">Heavyweight Oversized Hoodie</h3>
                    <div class="text-xs text-slate-500 mt-1">650 EGP · Citystars (1.8 km)</div>
                    <div class="flex items-center gap-2 mt-2.5">
                      <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">In Stock (M, XL)</span>
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">AI Try-On Ready</span>
                    </div>
                  </div>
                </div>

                <!-- Two Purchase Journeys -->
                <div class="grid grid-cols-2 gap-3">
                  <div class="bg-white rounded-2xl p-4 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/></svg>
                    </div>
                    <h4 class="text-xs font-bold text-slate-900">Reserve & Pick Up</h4>
                    <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">Hold your size free for 24h with an instant QR pass.</p>
                  </div>
                  <div class="bg-white rounded-2xl p-4 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    </div>
                    <h4 class="text-xs font-bold text-slate-900">Order & Deliver</h4>
                    <p class="text-[11px] text-slate-500 mt-1 leading-relaxed">Same-day Cairo courier with Cash on Delivery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Three Connected Sides -->
      <section class="py-16 lg:py-20 bg-slate-50/60 border-b border-slate-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">How FitFind Works</span>
            <h2 class="font-display text-3xl font-bold text-slate-900 mt-2">One connected local fashion platform</h2>
            <p class="text-sm text-slate-600 mt-2 leading-relaxed">Bridging online convenience and physical boutiques across three core experiences.</p>
          </div>

          <div class="grid md:grid-cols-3 gap-6 mt-10">
            <div class="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-slate-300 transition-all">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm mb-5">01</div>
              <h3 class="text-base font-bold text-slate-900">Customer Discovery & Try-On</h3>
              <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                Search local brands by neighborhood, compare exact branch prices in EGP, preview garments with AI Virtual Try-On, and reserve or order in seconds.
              </p>
              <button data-action="set-persona" data-persona="customer" class="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                Try Customer Experience →
              </button>
            </div>

            <div class="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-slate-300 transition-all">
              <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm mb-5">02</div>
              <h3 class="text-base font-bold text-slate-900">Retailer Operations Hub</h3>
              <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                Connect Odoo POS or CSV spreadsheets, manage multi-branch stock in real time, verify customer QR pickup passes, and dispatch local couriers.
              </p>
              <button data-action="set-persona" data-persona="retailer" class="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                Open Retailer Dashboard →
              </button>
            </div>

            <div class="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-slate-300 transition-all">
              <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm mb-5">03</div>
              <h3 class="text-base font-bold text-slate-900">FitFind AI Demand Intelligence</h3>
              <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                Spot missed sales before they happen. See exactly which sizes and neighborhoods have unmet search demand and execute 1-click restocks.
              </p>
              <button data-action="open-unmet-demand" class="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                Inspect AI Radar →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

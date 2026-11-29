// FitFind - Customer Local Discovery Catalog (with Visual Search, AI Recommendations & Compare)
import { store } from '../store.js';
import { CATEGORIES } from '../data.js';
import { formatEgp, escapeHtml, showToast } from '../utils.js';

export function renderCatalog(state) {
  const {
    products,
    stores,
    customerNeighborhood,
    catalogCategory,
    catalogSearch,
    catalogSizeFilter,
    catalogMaxPrice,
    compareProductIds,
    visualSearchActive
  } = state;

  // Filter products
  const filtered = products.filter(p => {
    if (visualSearchActive) {
      // Simulate visual similarity match (tops/streetwear)
      return p.category === 'hoodies' || p.category === 'jackets' || p.category === 't-shirts';
    }
    if (catalogCategory !== 'all' && p.category !== catalogCategory) return false;
    if (catalogSearch.trim()) {
      const q = catalogSearch.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchStore = p.storeName.toLowerCase().includes(q);
      const matchTag = p.tags.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchStore && !matchTag) return false;
    }
    if (catalogSizeFilter !== 'all') {
      const hasSize = p.variants.some(v => v.size === catalogSizeFilter && Object.values(v.branchStock).some(qty => qty > 0));
      if (!hasSize) return false;
    }
    if (p.basePriceEgp > catalogMaxPrice) return false;
    return true;
  });

  // AI Recommended products (prioritize customer preferences if set!)
  const prefs = state.customerUser?.preferences;
  let recommended = products.filter(p => !state.viewedProductIds.includes(p.id));
  if (prefs && prefs.categories?.length) {
    const prefMatches = recommended.filter(p => prefs.categories.includes(p.category));
    if (prefMatches.length > 0) recommended = prefMatches;
  }
  recommended = recommended.slice(0, 3);

  function getNeighborhoodAvailability(product) {
    const storeObj = stores.find(s => s.id === product.storeId);
    if (!storeObj) return { totalStock: 0, nearbyStock: 0, minPrice: product.basePriceEgp };

    let totalStock = 0;
    let nearbyStock = 0;
    let minPrice = product.basePriceEgp;

    for (const branch of storeObj.branches) {
      let branchQty = 0;
      for (const v of product.variants) {
        branchQty += (v.branchStock[branch.id] || 0);
        const bPrice = v.branchPriceEgp[branch.id];
        if (bPrice && bPrice < minPrice) minPrice = bPrice;
      }
      totalStock += branchQty;
      if (branchQty > 0 && branch.neighborhood === customerNeighborhood) {
        nearbyStock += branchQty;
      }
    }
    return { totalStock, nearbyStock, minPrice };
  }

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      
      <!-- Top Discovery Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 mb-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
            Browsing near ${escapeHtml(customerNeighborhood)}, Cairo
          </div>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">Local Fashion Marketplace</h1>
          <p class="text-sm text-slate-500 mt-1">Guest browsing enabled · Compare branch stock, try on with AI, reserve or order.</p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            data-action="open-visual-search"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-xs font-semibold shadow-sm transition-all"
          >
            <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            Visual Search (AI)
          </button>

          <button
            data-action="open-tryon"
            data-product-id="${products[0]?.id || ''}"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
            AI Virtual Try-On Studio
          </button>
        </div>
      </div>

      <!-- Visual Search Active Banner -->
      ${visualSearchActive ? `
        <div class="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/></svg>
            </div>
            <div>
              <div class="text-xs font-bold text-indigo-950">AI Visual Similarity Match Active</div>
              <div class="text-[11px] text-indigo-700">Showing visually similar streetwear tops & outerwear from local Cairo boutiques.</div>
            </div>
          </div>
          <button data-action="clear-visual-search" class="px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs font-semibold text-indigo-700 hover:bg-indigo-50">
            Clear Visual Search
          </button>
        </div>
      ` : ''}

      <!-- Search & Filters Bar -->
      <div class="bg-slate-50/70 rounded-2xl p-4 border border-slate-200/80 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div class="md:col-span-5 relative">
            <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input
              id="catalog-search-input"
              type="text"
              value="${escapeHtml(catalogSearch)}"
              placeholder="Search hoodies, linen shirts, sneakers, brands..."
              class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div class="md:col-span-3 flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
            <span class="text-[11px] font-semibold text-slate-500 mr-1">Size:</span>
            ${['all', 'S', 'M', 'L', 'XL'].map(sz => `
              <button
                data-action="filter-size"
                data-size="${sz}"
                class="flex-1 py-1 rounded-lg text-[11px] font-bold transition-colors ${catalogSizeFilter === sz ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
    }"
              >${sz === 'all' ? 'All' : sz}</button>
            `).join('')}
          </div>

          <div class="md:col-span-4 flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-3.5 py-2">
            <span class="text-[11px] font-semibold text-slate-500 whitespace-nowrap">Max Price:</span>
            <input
              id="catalog-price-range"
              type="range"
              min="300"
              max="1500"
              step="50"
              value="${catalogMaxPrice}"
              class="flex-1 accent-indigo-600 cursor-pointer"
            />
            <span class="text-xs font-bold text-slate-900 whitespace-nowrap">${catalogMaxPrice} EGP</span>
          </div>
        </div>

        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${CATEGORIES.map(cat => {
      const active = catalogCategory === cat.id && !visualSearchActive;
      return `
              <button
                data-action="filter-category"
                data-category="${cat.id}"
                class="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${active
          ? 'bg-slate-900 text-white shadow-sm'
          : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
        }"
              >
                ${escapeHtml(cat.name)}
              </button>
            `;
    }).join('')}
        </div>
      </div>

      <!-- Product Grid -->
      <div class="space-y-4">
        <div class="flex items-center justify-between text-xs text-slate-500">
          <span>Showing <strong class="text-slate-900">${filtered.length}</strong> local items · Select up to 3 to compare side-by-side</span>
          ${(catalogSearch || catalogCategory !== 'all' || catalogSizeFilter !== 'all' || visualSearchActive) ? `
            <button data-action="reset-catalog-filters" class="font-semibold text-indigo-600 hover:text-indigo-700">Reset Filters</button>
          ` : ''}
        </div>

        ${filtered.length === 0 ? `
          <div class="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <h3 class="text-sm font-bold text-slate-900">No matching local garments found</h3>
            <p class="text-xs text-slate-500 mt-1">Try adjusting your size filter, price range, or search keywords.</p>
            <button data-action="reset-catalog-filters" class="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Show All Products</button>
          </div>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered.map(product => {
      const avail = getNeighborhoodAvailability(product);
      const isCompared = compareProductIds.includes(product.id);
      const stockBadge = avail.nearbyStock > 0
        ? `<span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>In Stock in ${escapeHtml(customerNeighborhood)}</span>`
        : avail.totalStock > 0
          ? `<span class="badge-clean bg-amber-50 text-amber-700 border border-amber-200">In Other Cairo Branches</span>`
          : `<span class="badge-clean bg-rose-50 text-rose-700 border border-rose-200">Sold Out</span>`;

      return `
                <div class="group bg-white rounded-2xl border ${isCompared ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-200/90 hover:border-slate-300'} overflow-hidden transition-all hover:shadow-md flex flex-col">
                  <div class="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer" data-action="open-product" data-product-id="${product.id}">
                    <img
                      src="${escapeHtml(product.imageUrl)}"
                      alt="${escapeHtml(product.name)}"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div class="absolute top-3 left-3 flex items-center gap-1.5">${stockBadge}</div>

                    <button
                      data-action="toggle-compare"
                      data-product-id="${product.id}"
                      onclick="event.stopPropagation()"
                      class="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${isCompared ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/95 text-slate-700 border-slate-200 hover:bg-slate-900 hover:text-white'
        }"
                    >
                      ${isCompared ? '✓ Comparing' : '+ Compare'}
                    </button>

                    ${product.tryOnSupported ? `
                      <button
                        data-action="open-tryon"
                        data-product-id="${product.id}"
                        onclick="event.stopPropagation()"
                        class="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur text-slate-900 border border-slate-200 shadow-sm text-[11px] font-bold flex items-center gap-1.5 hover:bg-slate-900 hover:text-white transition-colors"
                      >
                        <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                        Try On AI
                      </button>
                    ` : ''}
                  </div>

                  <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <div class="flex items-center gap-2">
                          <img src="${escapeHtml(product.storeLogo)}" alt="" class="w-5 h-5 rounded-full object-cover border border-slate-200" />
                          <span class="text-xs font-semibold text-slate-600">${escapeHtml(product.storeName)}</span>
                        </div>
                        <div class="flex items-center gap-1 text-xs font-semibold text-amber-600">
                          ★ ${product.rating} <span class="text-slate-400 font-normal">(${product.reviewCount})</span>
                        </div>
                      </div>

                      <h3
                        data-action="open-product"
                        data-product-id="${product.id}"
                        class="text-base font-bold text-slate-900 leading-snug cursor-pointer hover:text-indigo-600 transition-colors"
                      >
                        ${escapeHtml(product.name)}
                      </h3>

                      <div class="flex flex-wrap gap-1.5 mt-2.5">
                        ${product.variants.map(v => `
                          <span class="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[10px] font-semibold text-slate-600">
                            ${escapeHtml(v.size)}
                          </span>
                        `).join('')}
                      </div>
                    </div>

                    <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <div class="text-[11px] text-slate-400">From</div>
                        <div class="font-display text-lg font-bold text-slate-900">${formatEgp(avail.minPrice)}</div>
                      </div>
                      <button
                        data-action="open-product"
                        data-product-id="${product.id}"
                        class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                      >
                        View Branches
                      </button>
                    </div>
                  </div>
                </div>
              `;
    }).join('')}
          </div>
        `}
      </div>

      <!-- AI Personalized Recommendations Strip -->
      <div class="pt-8 border-t border-slate-100 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">AI Personalized Discovery</span>
            <h2 class="font-display text-lg font-bold text-slate-900">
              ${prefs ? `Recommended for ${escapeHtml(state.customerUser.name.split(' ')[0])}` : 'Recommended Based on Your Activity'}
            </h2>
          </div>
          ${prefs ? `
            <button data-action="open-preferences-modal" class="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100">
              Sizes: ${escapeHtml(prefs.sizes.join('/'))} · ${escapeHtml(prefs.styles[0] || 'Custom')} · Edit
            </button>
          ` : `
            <button data-action="open-auth-modal" class="text-xs font-semibold text-indigo-600 hover:underline">
              Sign up to set style preferences →
            </button>
          `}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${recommended.map(p => `
            <div data-action="open-product" data-product-id="${p.id}" class="p-3 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 transition-all cursor-pointer flex items-center gap-3.5">
              <img src="${escapeHtml(p.imageUrl)}" class="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0" alt="" />
              <div class="min-w-0">
                <div class="text-[10px] font-semibold text-indigo-600 truncate">${escapeHtml(p.storeName)}</div>
                <div class="text-xs font-bold text-slate-900 truncate mt-0.5">${escapeHtml(p.name)}</div>
                <div class="text-xs font-bold text-slate-700 mt-1">${formatEgp(p.basePriceEgp)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Floating Comparison Bar -->
      ${compareProductIds.length > 0 ? `
        <div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-4 border border-slate-700">
          <span class="text-xs font-semibold">${compareProductIds.length} product(s) selected for comparison</span>
          <button data-action="open-compare-modal" class="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold">
            Compare Side-by-Side
          </button>
          <button data-action="clear-compare" class="text-xs text-slate-400 hover:text-white">Clear</button>
        </div>
      ` : ''}

      ${renderVisualSearchModal(state)}
      ${renderCompareModal(state)}
    </div>
  `;
}

function renderVisualSearchModal(state) {
  if (!state.isVisualSearchOpen) return '';
  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-visual-search">
      <div class="modal-content bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 p-6 space-y-5" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">AI Computer Vision</span>
            <h3 class="text-base font-bold text-slate-900">Visual Product Search</h3>
          </div>
          <button data-action="close-visual-search" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <p class="text-xs text-slate-500">Upload an outfit photo to extract visual embeddings and find matching items in nearby Cairo boutiques.</p>

        <label class="block p-8 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 text-center cursor-pointer hover:border-indigo-400 transition-colors">
          <input id="visual-search-file" type="file" accept="image/*" class="hidden" />
          <div class="text-xs font-bold text-slate-900">Click to Upload Outfit Photo</div>
          <div class="text-[11px] text-slate-400 mt-1">JPG, PNG supported</div>
        </label>

        <button data-action="run-sample-visual-search" class="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
          Test with Sample Streetwear Photo →
        </button>
      </div>
    </div>
  `;
}

function renderCompareModal(state) {
  if (!state.isCompareModalOpen || state.compareProductIds.length === 0) return '';
  const items = state.compareProductIds.map(id => store.getProductById(id)).filter(Boolean);

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-compare-modal">
      <div class="modal-content bg-white rounded-3xl max-w-4xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900">Side-by-Side Product Comparison</h3>
          <button data-action="close-compare-modal" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="overflow-x-auto p-6">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-slate-200">
                <th class="py-3 pr-4 text-slate-400 font-bold uppercase text-[10px] w-36">Attribute</th>
                ${items.map(p => `
                  <th class="py-3 px-4 min-w-[200px]">
                    <img src="${escapeHtml(p.imageUrl)}" class="w-20 h-24 object-cover rounded-xl border border-slate-200 mb-2" alt="" />
                    <div class="font-bold text-slate-900 text-sm">${escapeHtml(p.name)}</div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr>
                <td class="py-3 pr-4 font-semibold text-slate-500">Retailer</td>
                ${items.map(p => `<td class="py-3 px-4 font-semibold text-indigo-600">${escapeHtml(p.storeName)}</td>`).join('')}
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold text-slate-500">Base Price</td>
                ${items.map(p => `<td class="py-3 px-4 font-bold text-slate-900">${formatEgp(p.basePriceEgp)}</td>`).join('')}
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold text-slate-500">Available Sizes</td>
                ${items.map(p => `<td class="py-3 px-4">${p.variants.map(v => v.size).join(', ')}</td>`).join('')}
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold text-slate-500">Try-On AI</td>
                ${items.map(p => `<td class="py-3 px-4">${p.tryOnSupported ? '<span class="text-emerald-600 font-bold">Supported</span>' : '<span class="text-slate-400">Catalog Only</span>'}</td>`).join('')}
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold text-slate-500">Action</td>
                ${items.map(p => `
                  <td class="py-3 px-4">
                    <button data-action="open-product" data-product-id="${p.id}" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold">Select Branch</button>
                  </td>
                `).join('')}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

export function bindCatalogEvents(root) {
  const searchInput = root.querySelector('#catalog-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      store.setState({ catalogSearch: e.target.value });
      setTimeout(() => {
        const el = document.querySelector('#catalog-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      }, 0);
    });
  }

  const priceRange = root.querySelector('#catalog-price-range');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      store.setState({ catalogMaxPrice: Number(e.target.value) });
    });
  }

  const vsFile = root.querySelector('#visual-search-file');
  if (vsFile) {
    vsFile.addEventListener('change', (e) => {
      if (e.target.files?.[0]) {
        store.setState({ isVisualSearchOpen: false, visualSearchActive: true });
        showToast('Visual Match Found', 'Matched 4 visually similar items in Cairo boutiques.', 'success');
      }
    });
  }
}

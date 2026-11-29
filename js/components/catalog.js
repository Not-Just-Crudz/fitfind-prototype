// FitFind - Customer Local Discovery Catalog
import { store } from '../store.js';
import { CATEGORIES } from '../data.js';
import { formatEgp, escapeHtml } from '../utils.js';

export function renderCatalog(state) {
  const { products, stores, customerNeighborhood, catalogCategory, catalogSearch, catalogSizeFilter, catalogMaxPrice } = state;

  // Filter products
  const filtered = products.filter(p => {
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

  // Helper to get stock summary for neighborhood
  function getNeighborhoodAvailability(product) {
    const storeObj = stores.find(s => s.id === product.storeId);
    if (!storeObj) return { totalStock: 0, nearbyBranches: 0, minPrice: product.basePriceEgp };

    let totalStock = 0;
    let nearbyStock = 0;
    let nearbyBranches = 0;
    let minPrice = product.basePriceEgp;

    for (const branch of storeObj.branches) {
      let branchQty = 0;
      for (const v of product.variants) {
        branchQty += (v.branchStock[branch.id] || 0);
        const bPrice = v.branchPriceEgp[branch.id];
        if (bPrice && bPrice < minPrice) minPrice = bPrice;
      }
      totalStock += branchQty;
      if (branchQty > 0) {
        if (branch.neighborhood === customerNeighborhood) {
          nearbyStock += branchQty;
          nearbyBranches++;
        }
      }
    }

    return { totalStock, nearbyStock, nearbyBranches, minPrice, branchCount: storeObj.branches.length };
  }

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Top Discovery Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 mb-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
            Browsing near ${escapeHtml(customerNeighborhood)}, Cairo
          </div>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">Local Fashion Catalog</h1>
          <p class="text-sm text-slate-500 mt-1">Real-time branch stock, price comparisons & AI virtual try-on.</p>
        </div>

        <button
          data-action="open-tryon"
          data-product-id="${products[0]?.id || ''}"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all self-start"
        >
          <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
          Launch AI Try-On Studio
        </button>
      </div>

      <!-- Search & Filters Bar -->
      <div class="bg-slate-50/70 rounded-2xl p-4 border border-slate-200/80 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
          <!-- Search input -->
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

          <!-- Size Filter -->
          <div class="md:col-span-3 flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
            <span class="text-[11px] font-semibold text-slate-500 mr-1">Size:</span>
            ${['all', 'S', 'M', 'L', 'XL'].map(sz => `
              <button
                data-action="filter-size"
                data-size="${sz}"
                class="flex-1 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  catalogSizeFilter === sz ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }"
              >${sz === 'all' ? 'All' : sz}</button>
            `).join('')}
          </div>

          <!-- Max Price -->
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

        <!-- Category Pills -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${CATEGORIES.map(cat => {
            const active = catalogCategory === cat.id;
            return `
              <button
                data-action="filter-category"
                data-category="${cat.id}"
                class="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  active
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

      <!-- Results Count -->
      <div class="flex items-center justify-between text-xs text-slate-500">
        <span>Showing <strong class="text-slate-900">${filtered.length}</strong> local items available</span>
        ${(catalogSearch || catalogCategory !== 'all' || catalogSizeFilter !== 'all') ? `
          <button data-action="reset-catalog-filters" class="font-semibold text-indigo-600 hover:text-indigo-700">Reset Filters</button>
        ` : ''}
      </div>

      <!-- Product Grid -->
      ${filtered.length === 0 ? `
        <div class="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <div class="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-400 mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <h3 class="text-sm font-bold text-slate-900">No matching local garments found</h3>
          <p class="text-xs text-slate-500 mt-1">Try adjusting your size filter, price range, or search keywords.</p>
          <button data-action="reset-catalog-filters" class="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Show All Products</button>
        </div>
      ` : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${filtered.map(product => {
            const avail = getNeighborhoodAvailability(product);
            const stockBadge = avail.nearbyStock > 0
              ? `<span class="badge-clean bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>In Stock in ${escapeHtml(customerNeighborhood)}</span>`
              : avail.totalStock > 0
              ? `<span class="badge-clean bg-amber-50 text-amber-700 border border-amber-200">In Stock in Other Branches</span>`
              : `<span class="badge-clean bg-rose-50 text-rose-700 border border-rose-200">Sold Out</span>`;

            return `
              <div class="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 overflow-hidden transition-all hover:shadow-md flex flex-col">
                <!-- Image Box -->
                <div class="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer" data-action="open-product" data-product-id="${product.id}">
                  <img
                    src="${escapeHtml(product.imageUrl)}"
                    alt="${escapeHtml(product.name)}"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div class="absolute top-3 left-3 flex items-center gap-1.5">
                    ${stockBadge}
                  </div>
                  <button
                    data-action="open-tryon"
                    data-product-id="${product.id}"
                    onclick="event.stopPropagation()"
                    class="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur text-slate-900 border border-slate-200 shadow-sm text-[11px] font-bold flex items-center gap-1.5 hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    <svg class="w-3.5 h-3.5 text-indigo-600 group-hover:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                    Try On AI
                  </button>
                </div>

                <!-- Content -->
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
                      Compare Branches
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

export function bindCatalogEvents(root) {
  const searchInput = root.querySelector('#catalog-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      store.setState({ catalogSearch: e.target.value });
      // Maintain focus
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
}

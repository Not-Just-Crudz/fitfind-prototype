// FitFind - Product Detail, Branch Availability, Maps & Customer Q&A Modal
import { store } from '../store.js';
import { formatEgp, escapeHtml } from '../utils.js';

let selectedVariantId = null;

export function renderProductModal(state) {
  if (!state.selectedProductId) return '';
  const product = store.getProductById(state.selectedProductId);
  if (!product) return '';

  const storeObj = state.stores.find(s => s.id === product.storeId);
  const branches = storeObj ? storeObj.branches : [];
  const productQuestions = state.questions.filter(q => q.productId === product.id);

  if (!selectedVariantId || !product.variants.some(v => v.id === selectedVariantId)) {
    selectedVariantId = product.variants[0]?.id || null;
  }
  const activeVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];

  const sortedBranches = [...branches].sort((a, b) => {
    const aMatch = a.neighborhood === state.customerNeighborhood ? -1 : 0;
    const bMatch = b.neighborhood === state.customerNeighborhood ? -1 : 0;
    if (aMatch !== bMatch) return aMatch - bMatch;
    return a.distanceKm - b.distanceKm;
  });

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-product-modal">
      <div class="modal-content bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <div class="flex items-center gap-2.5">
            <img src="${escapeHtml(product.storeLogo)}" class="w-8 h-8 rounded-full object-cover border border-slate-200" alt="" />
            <div>
              <div class="flex items-center gap-2">
                <h3 class="text-xs font-bold text-slate-900">${escapeHtml(product.storeName)}</h3>
                ${storeObj?.instagram ? `<span class="text-[10px] text-indigo-600 font-semibold">${escapeHtml(storeObj.instagram)}</span>` : ''}
              </div>
              <p class="text-[11px] text-slate-500">Live Multi-Branch Inventory & Store Comparison</p>
            </div>
          </div>
          <button data-action="close-product-modal" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Body -->
        <div class="overflow-y-auto p-6 space-y-8">
          <div class="grid md:grid-cols-12 gap-6">
            <!-- Product Image -->
            <div class="md:col-span-5 space-y-3">
              <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative">
                <img src="${escapeHtml(product.imageUrl)}" alt="${escapeHtml(product.name)}" class="w-full h-full object-cover" />
                ${product.tryOnSupported ? `
                  <button
                    data-action="open-tryon"
                    data-product-id="${product.id}"
                    class="absolute bottom-3 inset-x-3 py-2.5 rounded-xl bg-slate-900/90 backdrop-blur text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all shadow-lg"
                  >
                    <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                    Try On Virtually with AI
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- Product Info & Variants -->
            <div class="md:col-span-7 space-y-5">
              <div>
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider">${escapeHtml(product.category)}</span>
                  <span class="text-xs font-semibold text-amber-600">★ ${product.rating} (${product.reviewCount} reviews)</span>
                </div>
                <h2 class="font-display text-2xl font-bold text-slate-900">${escapeHtml(product.name)}</h2>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">${escapeHtml(product.description)}</p>
              </div>

              <!-- Variant Picker -->
              <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Select Size & Colorway</span>
                  <span class="text-[11px] font-mono text-slate-500">SKU: ${escapeHtml(activeVariant.sku)}</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${product.variants.map(v => {
                    const isSelected = v.id === activeVariant.id;
                    const totalQty = Object.values(v.branchStock).reduce((a, b) => a + b, 0);
                    return `
                      <button
                        data-action="select-product-variant"
                        data-variant-id="${v.id}"
                        class="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }"
                      >
                        <span class="w-3 h-3 rounded-full border border-slate-300" style="background-color: ${escapeHtml(v.colorHex)}"></span>
                        <span>Size ${escapeHtml(v.size)}</span>
                        <span class="text-[10px] ${isSelected ? 'text-slate-300' : 'text-slate-400'}">(${totalQty} left)</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Branch Comparison Table -->
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Nearby Cairo Branches — Size ${escapeHtml(activeVariant.size)}</h4>
                  <span class="text-[11px] text-slate-400">Sorted near ${escapeHtml(state.customerNeighborhood)}</span>
                </div>

                <div class="space-y-2.5">
                  ${sortedBranches.map(branch => {
                    const stock = activeVariant.branchStock[branch.id] ?? 0;
                    const price = activeVariant.branchPriceEgp[branch.id] ?? product.basePriceEgp;
                    const isOut = stock === 0;
                    const isLow = stock > 0 && stock <= 2;

                    return `
                      <div class="p-3.5 rounded-2xl border ${branch.neighborhood === state.customerNeighborhood ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-white'} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="space-y-1">
                          <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-sm font-bold text-slate-900">${escapeHtml(branch.name)}</span>
                            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">${escapeHtml(branch.neighborhood)} · ${branch.distanceKm} km</span>
                            <a
                              href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address + ', Cairo')}"
                              target="_blank"
                              rel="noopener"
                              class="text-[10px] font-semibold text-indigo-600 hover:underline"
                            >Directions ↗</a>
                          </div>
                          <div class="flex items-center gap-3 text-[11px]">
                            <span class="font-bold ${isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-emerald-600'}">
                              ${isOut ? 'Out of Stock' : isLow ? `Low Stock (${stock} left)` : `In Stock (${stock} available)`}
                            </span>
                            <span class="text-slate-400">|</span>
                            <span class="font-bold text-slate-900">${formatEgp(price)}</span>
                          </div>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                          <button
                            ${isOut ? 'disabled' : ''}
                            data-action="start-reservation"
                            data-product-id="${product.id}"
                            data-variant-id="${activeVariant.id}"
                            data-branch-id="${branch.id}"
                            class="px-3 py-2 rounded-xl text-[11px] font-semibold border transition-colors ${
                              isOut
                                ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                                : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-300'
                            }"
                          >
                            Reserve & Pick Up
                          </button>
                          <button
                            ${isOut || !branch.deliveryAvailable ? 'disabled' : ''}
                            data-action="add-to-cart-branch"
                            data-product-id="${product.id}"
                            data-variant-id="${activeVariant.id}"
                            data-branch-id="${branch.id}"
                            class="px-3 py-2 rounded-xl text-[11px] font-semibold transition-colors ${
                              isOut || !branch.deliveryAvailable
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-slate-900 hover:bg-slate-800 text-white'
                            }"
                          >
                            ${branch.deliveryAvailable ? `Order (${branch.estimatedDeliveryMins}m)` : 'Pickup Only'}
                          </button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Customer Questions & Retailer Answers -->
          <div class="pt-6 border-t border-slate-100 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-bold text-slate-900">Customer Questions & Store Answers</h4>
                <p class="text-[11px] text-slate-500">Answered directly by ${escapeHtml(product.storeName)} staff</p>
              </div>
            </div>

            <form id="product-question-form" class="flex gap-2">
              <input
                name="question"
                required
                placeholder="Ask about fit, fabric, or branch availability..."
                class="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
              />
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">Ask Store</button>
            </form>

            <div class="space-y-2.5">
              ${productQuestions.length === 0 ? `
                <p class="text-xs text-slate-400">No questions yet. Be the first to ask!</p>
              ` : productQuestions.map(q => `
                <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5 text-xs">
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-slate-900">Q: ${escapeHtml(q.question)}</span>
                    <span class="text-[10px] text-slate-400">${escapeHtml(q.customerName)} · ${escapeHtml(q.createdAt)}</span>
                  </div>
                  ${q.answer ? `
                    <div class="text-slate-700 pl-3 border-l-2 border-indigo-400">
                      <strong class="text-indigo-700">Store Reply:</strong> ${escapeHtml(q.answer)}
                    </div>
                  ` : `
                    <div class="text-[11px] text-amber-600 font-medium">Awaiting staff reply...</div>
                  `}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function setSelectedProductVariant(variantId) {
  selectedVariantId = variantId;
}

export function bindProductModalEvents(root) {
  const form = root.querySelector('#product-question-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const qText = fd.get('question')?.trim();
      if (!qText || !store.state.selectedProductId) return;
      store.submitQuestion(store.state.selectedProductId, store.state.customerUser?.name || 'Guest Shopper', qText);
    });
  }
}

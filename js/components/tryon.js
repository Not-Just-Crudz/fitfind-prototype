// FitFind - AI Virtual Try-On Studio Modal
import { store } from '../store.js';
import { TRY_ON_MODELS } from '../data.js';
import { formatEgp, escapeHtml, showToast } from '../utils.js';

let tryOnState = {
  modelId: TRY_ON_MODELS[0].id,
  customPhotoUrl: null,
  selectedSize: 'L',
  isProcessing: false,
  hasResult: false,
  sliderPercent: 50
};

export function resetTryOnState(product) {
  tryOnState = {
    modelId: TRY_ON_MODELS[0].id,
    customPhotoUrl: null,
    selectedSize: product?.variants[0]?.size || 'M',
    isProcessing: false,
    hasResult: false,
    sliderPercent: 50
  };
}

export function renderTryOnModal(state) {
  if (!state.tryOnProductId) return '';
  const product = store.getProductById(state.tryOnProductId) || state.products[0];
  if (!product) return '';

  const selectedModel = TRY_ON_MODELS.find(m => m.id === tryOnState.modelId) || TRY_ON_MODELS[0];
  const basePhotoUrl = tryOnState.customPhotoUrl || selectedModel.imageUrl;

  return `
    <div class="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4" data-action="close-tryon">
      <div class="modal-content bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col" onclick="event.stopPropagation()">
        
        <!-- Header -->
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
            </div>
            <div>
              <h3 class="text-sm font-bold text-slate-900">FitFind AI Virtual Try-On Studio</h3>
              <p class="text-[11px] text-slate-500">Preview ${escapeHtml(product.name)} on your body before buying</p>
            </div>
          </div>
          <button data-action="close-tryon" class="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Studio Body -->
        <div class="overflow-y-auto p-6 grid lg:grid-cols-12 gap-6 flex-1">
          
          <!-- Left Controls (5 cols) -->
          <div class="lg:col-span-5 space-y-6">
            <!-- Step 1: Select Photo or Model -->
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <label class="text-xs font-bold uppercase tracking-wider text-slate-500">1. Choose Subject</label>
                <label class="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer">
                  + Upload Your Photo
                  <input id="tryon-photo-upload" type="file" accept="image/*" class="hidden" />
                </label>
              </div>
              
              <div class="grid grid-cols-2 gap-2.5">
                ${TRY_ON_MODELS.map(m => {
                  const active = !tryOnState.customPhotoUrl && tryOnState.modelId === m.id;
                  return `
                    <button
                      data-action="tryon-select-model"
                      data-model-id="${m.id}"
                      class="p-2 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        active ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900' : 'border-slate-200 hover:border-slate-300 bg-white'
                      }"
                    >
                      <img src="${escapeHtml(m.imageUrl)}" class="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0" alt="" />
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(m.name)}</div>
                        <div class="text-[10px] text-slate-500">${escapeHtml(m.height)} · ${escapeHtml(m.standardSize)}</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Step 2: Select Garment & Size -->
            <div class="space-y-3 pt-2 border-t border-slate-100">
              <label class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Garment & Size</label>
              <div class="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center gap-3">
                <img src="${escapeHtml(product.imageUrl)}" class="w-14 h-16 rounded-xl object-cover bg-white border border-slate-200" alt="" />
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(product.name)}</div>
                  <div class="text-[11px] text-slate-500">${escapeHtml(product.storeName)} · ${formatEgp(product.basePriceEgp)}</div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-slate-600 mr-1">Try Size:</span>
                ${['S', 'M', 'L', 'XL'].map(sz => `
                  <button
                    data-action="tryon-select-size"
                    data-size="${sz}"
                    class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      tryOnState.selectedSize === sz
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }"
                  >${sz}</button>
                `).join('')}
              </div>
            </div>

            <!-- Generate CTA -->
            <button
              data-action="tryon-generate"
              ${tryOnState.isProcessing ? 'disabled' : ''}
              class="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
            >
              ${tryOnState.isProcessing ? `
                <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>AI Diffusion Rendering...</span>
              ` : `
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                <span>${tryOnState.hasResult ? 'Regenerate AI Preview' : 'Generate AI Try-On Preview'}</span>
              `}
            </button>

            <!-- Fit Report (Visible when hasResult) -->
            ${tryOnState.hasResult ? `
              <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-emerald-900">AI Fit & Drape Analysis</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">96% Match</span>
                </div>
                <p class="text-[11px] text-emerald-800 leading-relaxed">
                  Size <strong>${escapeHtml(tryOnState.selectedSize)}</strong> gives a relaxed street drape for <strong>${escapeHtml(selectedModel.height)}</strong>. Shoulder seam aligns cleanly with natural silhouette.
                </p>
                <div class="pt-1 flex gap-2">
                  <button
                    data-action="open-product"
                    data-product-id="${product.id}"
                    class="flex-1 py-2 rounded-xl bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800 transition-colors"
                  >
                    Reserve / Buy Size ${escapeHtml(tryOnState.selectedSize)}
                  </button>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Right Preview Viewport (7 cols) -->
          <div class="lg:col-span-7 flex flex-col">
            <div class="relative flex-1 min-h-[420px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
              
              ${tryOnState.isProcessing ? `
                <div class="text-center space-y-3 p-8">
                  <div class="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto shadow-sm">
                    <svg class="w-7 h-7 text-indigo-600 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  </div>
                  <h4 class="text-sm font-bold text-slate-900">Mapping ${escapeHtml(product.name)}...</h4>
                  <p class="text-xs text-slate-500">Aligning fabric drape, lighting, and ${escapeHtml(tryOnState.selectedSize)} fit proportions.</p>
                </div>
              ` : tryOnState.hasResult ? `
                <!-- Interactive Before / After Comparison Slider -->
                <div id="tryon-comparison" class="comparison-container w-full h-full min-h-[420px]">
                  <!-- After Layer (AI Fitted) -->
                  <div class="absolute inset-0">
                    <img src="${escapeHtml(basePhotoUrl)}" class="w-full h-full object-cover" alt="Before" />
                    <!-- Garment Overlay Simulation -->
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent flex items-center justify-center pointer-events-none">
                      <img
                        src="${escapeHtml(product.imageUrl)}"
                        class="w-48 h-56 object-cover rounded-2xl shadow-2xl border-2 border-white/80 opacity-90 transform translate-y-6"
                        alt="Fitted Garment"
                      />
                    </div>
                    <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold shadow">AI Fitted (${escapeHtml(tryOnState.selectedSize)})</span>
                  </div>

                  <!-- Before Layer (Original Photo Clipped) -->
                  <div
                    id="tryon-before-layer"
                    class="absolute inset-0 overflow-hidden"
                    style="clip-path: inset(0 ${100 - tryOnState.sliderPercent}% 0 0);"
                  >
                    <img src="${escapeHtml(basePhotoUrl)}" class="w-full h-full object-cover" alt="Original" />
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-bold">Original</span>
                  </div>

                  <!-- Drag Handle -->
                  <div
                    id="tryon-slider-handle"
                    class="comparison-slider-handle"
                    style="left: ${tryOnState.sliderPercent}%;"
                  ></div>
                </div>
              ` : `
                <!-- Idle Preview -->
                <div class="relative w-full h-full min-h-[420px]">
                  <img src="${escapeHtml(basePhotoUrl)}" class="w-full h-full object-cover" alt="Selected Model" />
                  <div class="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent text-white">
                    <div class="text-xs font-bold">Ready for Virtual Try-On</div>
                    <div class="text-[11px] text-slate-200 mt-0.5">Click "Generate AI Try-On Preview" to drape ${escapeHtml(product.name)} onto this photo.</div>
                  </div>
                </div>
              `}
            </div>
            ${tryOnState.hasResult ? `
              <p class="text-[11px] text-slate-400 text-center mt-2">Drag the center slider left/right to compare original vs. AI-fitted preview</p>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function handleTryOnAction(action, dataset) {
  if (action === 'tryon-select-model') {
    tryOnState.modelId = dataset.modelId;
    tryOnState.customPhotoUrl = null;
    tryOnState.hasResult = false;
    store.notify();
  } else if (action === 'tryon-select-size') {
    tryOnState.selectedSize = dataset.size;
    store.notify();
  } else if (action === 'tryon-generate') {
    tryOnState.isProcessing = true;
    tryOnState.hasResult = false;
    store.notify();
    setTimeout(() => {
      tryOnState.isProcessing = false;
      tryOnState.hasResult = true;
      tryOnState.sliderPercent = 50;
      store.notify();
      showToast('AI Try-On Ready', `96% Fit Match calculated for Size ${tryOnState.selectedSize}`, 'success');
    }, 1100);
  }
}

export function bindTryOnEvents(root) {
  const fileInput = root.querySelector('#tryon-photo-upload');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        tryOnState.customPhotoUrl = ev.target.result;
        tryOnState.hasResult = false;
        store.notify();
        showToast('Photo Uploaded', 'Custom photo loaded into AI Try-On Studio', 'success');
      };
      reader.readAsDataURL(file);
    });
  }

  const comp = root.querySelector('#tryon-comparison');
  if (comp) {
    let dragging = false;
    const updateSlider = (clientX) => {
      const rect = comp.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      tryOnState.sliderPercent = pct;
      const before = comp.querySelector('#tryon-before-layer');
      const handle = comp.querySelector('#tryon-slider-handle');
      if (before) before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      if (handle) handle.style.left = `${pct}%`;
    };

    comp.addEventListener('mousedown', (e) => {
      dragging = true;
      updateSlider(e.clientX);
    });
    window.addEventListener('mousemove', (e) => {
      if (dragging) updateSlider(e.clientX);
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
    });

    comp.addEventListener('touchstart', (e) => {
      dragging = true;
      updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (dragging && e.touches[0]) updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => {
      dragging = false;
    });
  }
}

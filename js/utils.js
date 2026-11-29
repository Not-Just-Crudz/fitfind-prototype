// FitFind - Plain Vanilla JS Utilities & SVG Icons

export function formatEgp(amount) {
  if (typeof amount !== 'number') return `${amount} EGP`;
  return `${amount.toLocaleString()} EGP`;
}

export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function fireConfetti() {
  if (typeof window.confetti === 'function') {
    window.confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#059669', '#d97706', '#0284c7']
    });
  }
}

export function showToast(title, message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto bg-white border border-slate-200 rounded-xl p-4 shadow-xl flex items-start gap-3 transition-all duration-300 transform translate-y-4 opacity-0';
  
  const iconColor = type === 'success' ? 'text-emerald-600 bg-emerald-50' : type === 'warning' ? 'text-amber-600 bg-amber-50' : 'text-indigo-600 bg-indigo-50';
  const iconSvg = type === 'success' 
    ? '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>'
    : type === 'warning'
    ? '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>'
    : '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';

  toast.innerHTML = `
    <div class="p-2 rounded-lg shrink-0 ${iconColor}">
      ${iconSvg}
    </div>
    <div class="flex-1 min-w-0">
      <h4 class="text-xs font-bold text-slate-900 tracking-wide">${escapeHtml(title)}</h4>
      <p class="text-xs text-slate-500 mt-0.5 leading-relaxed">${escapeHtml(message)}</p>
    </div>
    <button class="text-slate-400 hover:text-slate-600 p-1" onclick="this.parentElement.remove()">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/**
 * Generates an SVG QR Code visual matrix deterministically from a string
 */
export function generateQrSvg(dataString, size = 180) {
  // Deterministic pseudo-random matrix generator based on input string hash
  let hash = 0;
  for (let i = 0; i < dataString.length; i++) {
    hash = (hash << 5) - hash + dataString.charCodeAt(i);
    hash |= 0;
  }

  const cells = 21; // standard QR version 1 size
  const cellSize = size / cells;
  let rects = '';

  const isCorner = (r, c) => {
    if (r < 7 && c < 7) return true;
    if (r < 7 && c >= cells - 7) return true;
    if (r >= cells - 7 && c < 7) return true;
    return false;
  };

  const isCornerPattern = (r, c) => {
    // Top-left
    if (r <= 6 && c <= 6) {
      if (r === 0 || r === 6 || c === 0 || c === 6) return true;
      if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
      return false;
    }
    // Top-right
    if (r <= 6 && c >= cells - 7) {
      const col = c - (cells - 7);
      if (r === 0 || r === 6 || col === 0 || col === 6) return true;
      if (r >= 2 && r <= 4 && col >= 2 && col <= 4) return true;
      return false;
    }
    // Bottom-left
    if (r >= cells - 7 && c <= 6) {
      const row = r - (cells - 7);
      if (row === 0 || row === 6 || c === 0 || c === 6) return true;
      if (row >= 2 && row <= 4 && c >= 2 && c <= 4) return true;
      return false;
    }
    return false;
  };

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      let filled = false;
      if (isCorner(r, c)) {
        filled = isCornerPattern(r, c);
      } else if (r === 6 || c === 6) {
        // Timing patterns
        filled = (r + c) % 2 === 0;
      } else {
        // Data pattern based on string hash & coordinates
        const cellHash = Math.sin(hash + r * 31 + c * 17) * 10000;
        filled = (cellHash - Math.floor(cellHash)) > 0.46;
      }

      if (filled) {
        rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize + 0.2}" height="${cellSize + 0.2}" fill="#0f172a" />`;
      }
    }
  }

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="rounded-lg shadow-sm bg-white p-2 border border-slate-200">
      <rect width="${size}" height="${size}" fill="#ffffff" />
      ${rects}
    </svg>
  `;
}

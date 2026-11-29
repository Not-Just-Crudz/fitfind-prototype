// FitFind - Complete Product Workflow State Store (Plain Vanilla JS)
import {
  INITIAL_STORES,
  INITIAL_PRODUCTS,
  INITIAL_DEMO_REQUESTS,
  INITIAL_UNMET_DEMAND,
  INITIAL_QUESTIONS,
  INITIAL_COMMISSIONS,
  INITIAL_DISPUTES,
  COMMISSION_RATE
} from './data.js';
import { showToast, fireConfetti } from './utils.js';

const STORAGE_KEYS = {
  STORES: 'fitfind_v3_stores',
  PRODUCTS: 'fitfind_v3_products',
  RESERVATIONS: 'fitfind_v3_reservations',
  ORDERS: 'fitfind_v3_orders',
  CART: 'fitfind_v3_cart',
  DEMO_REQUESTS: 'fitfind_v3_demo_requests',
  UNMET_DEMANDS: 'fitfind_v3_unmet_demands',
  NOTIFICATIONS: 'fitfind_v3_notifications',
  QUESTIONS: 'fitfind_v3_questions',
  COMMISSIONS: 'fitfind_v3_commissions',
  DISPUTES: 'fitfind_v3_disputes',
  CUSTOMER_USER: 'fitfind_v3_customer_user'
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('LocalStorage write failed:', e);
  }
}

const DEFAULT_RESERVATIONS = [
  {
    id: 'res-sample-1',
    code: 'FF-RES-4912',
    productId: 'prod-oversized-black-hoodie',
    productName: 'Heavyweight Raw Edge Oversized Hoodie',
    productImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    variantId: 'var-hd-blk-m',
    size: 'M',
    colorName: 'Pitch Black',
    quantity: 1,
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    branchId: 'branch-nasr-city',
    branchName: 'Citystars Branch',
    branchAddress: 'Level 3, Phase 1, Citystars Mall, Omar Ibn El-Khattab St',
    priceEgp: 650,
    customerName: 'Ahmed Talaat',
    customerPhone: '+20 100 445 1199',
    customerEmail: 'ahmed.talaat@gmail.com',
    pickupDate: 'Today',
    pickupTimeSlot: '6:00 PM - 8:00 PM',
    expiresAt: 'In 21 hours',
    status: 'ready', // Pending -> Approved -> Ready -> QR Verified -> Closed
    qrVerifiedAt: null,
    verifiedByStaff: null,
    outcome: null,
    actualPurchasedEgp: null,
    createdAt: '1 hour ago'
  },
  {
    id: 'res-sample-2',
    code: 'FF-RES-5108',
    productId: 'prod-denim-jacket-washed',
    productName: 'Vintage Stone-Washed Trucker Denim Jacket',
    productImage: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    variantId: 'var-jkt-dnm-m',
    size: 'M',
    colorName: 'Vintage Blue',
    quantity: 1,
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    branchId: 'branch-nasr-city',
    branchName: 'Citystars Branch',
    branchAddress: 'Level 3, Phase 1, Citystars Mall, Omar Ibn El-Khattab St',
    priceEgp: 890,
    customerName: 'Laila Sherif',
    customerPhone: '+20 109 221 8844',
    customerEmail: 'laila.sherif@gmail.com',
    pickupDate: 'Today',
    pickupTimeSlot: '8:00 PM - 10:30 PM',
    expiresAt: 'In 23 hours',
    status: 'pending',
    qrVerifiedAt: null,
    verifiedByStaff: null,
    outcome: null,
    actualPurchasedEgp: null,
    createdAt: '10 mins ago'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ord-sample-1',
    orderNumber: 'FF-ORD-8821',
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    items: [
      {
        productId: 'prod-denim-jacket-washed',
        productName: 'Vintage Stone-Washed Trucker Denim Jacket',
        productImage: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
        variantId: 'var-jkt-dnm-m',
        size: 'M',
        colorName: 'Vintage Blue',
        priceEgp: 890,
        quantity: 1,
        branchId: 'branch-nasr-city',
        branchName: 'Citystars Branch'
      }
    ],
    subtotalEgp: 890,
    deliveryFeeEgp: 35,
    totalEgp: 925,
    customerName: 'Salma El-Kadi',
    customerPhone: '+20 112 334 5566',
    deliveryAddress: {
      district: 'Nasr City',
      street: '14 Abbas El-Akkad St',
      building: 'Bldg 14',
      apartment: 'Apt 8'
    },
    paymentMethod: 'cash_on_delivery',
    status: 'out_for_delivery', // pending -> confirmed -> preparing -> ready_for_shipment -> shipped -> out_for_delivery -> delivered
    courierName: 'Karim Hassan (FitFind Express)',
    estimatedArrival: '22 mins',
    createdAt: '45 mins ago'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New Reservation Request (Pending)',
    message: 'Laila Sherif requested Vintage Denim Jacket (Size M) at Citystars Branch. Awaiting staff approval.',
    type: 'info',
    read: false,
    timestamp: '10 mins ago'
  },
  {
    id: 'notif-2',
    title: 'AI Unmet Demand Alert',
    message: '194 shoppers in Nasr City searched for Size L Black Hoodie while stock was 0.',
    type: 'warning',
    read: false,
    timestamp: '18 mins ago'
  }
];

class FitFindStore {
  constructor() {
    this.listeners = new Set();

    this.state = {
      persona: 'landing', // 'landing' | 'customer' | 'retailer' | 'admin'
      customerNeighborhood: 'Nasr City',
      customerUser: loadFromStorage(STORAGE_KEYS.CUSTOMER_USER, null),
      isAuthModalOpen: false,
      isPreferencesModalOpen: false,
      catalogCategory: 'all',
      catalogSearch: '',
      catalogSizeFilter: 'all',
      catalogMaxPrice: 1500,
      viewedProductIds: ['prod-oversized-black-hoodie'],
      compareProductIds: [],
      isCompareModalOpen: false,
      isVisualSearchOpen: false,
      visualSearchActive: false,

      // Retailer dashboard state
      retailerTab: 'overview',
      retailerSelectedStoreId: 'store-urban-cairo',
      retailerBranchFilter: 'all',
      recordingSaleForReservationId: null,
      copilotMessages: [
        {
          role: 'assistant',
          text: 'Hello! I am your FitFind AI Retail Assistant. All answers are grounded in your authorized store records (views, reservations, QR visits, and actual recorded sales). Ask me about your best-performing products, branch stockouts, or conversion rates.'
        }
      ],

      // Admin dashboard state
      adminTab: 'overview',

      // Modals & Drawers
      selectedProductId: null,
      tryOnProductId: null,
      reservationContext: null,
      isCheckoutOpen: false,
      isCartOpen: false,
      isNotificationsOpen: false,
      isDemoRequestOpen: false,
      activeTracker: null,

      // Persisted entities
      stores: loadFromStorage(STORAGE_KEYS.STORES, INITIAL_STORES),
      products: loadFromStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS),
      reservations: loadFromStorage(STORAGE_KEYS.RESERVATIONS, DEFAULT_RESERVATIONS),
      orders: loadFromStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS),
      cart: loadFromStorage(STORAGE_KEYS.CART, []),
      demoRequests: loadFromStorage(STORAGE_KEYS.DEMO_REQUESTS, INITIAL_DEMO_REQUESTS),
      unmetDemands: loadFromStorage(STORAGE_KEYS.UNMET_DEMANDS, INITIAL_UNMET_DEMAND),
      notifications: loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS),
      questions: loadFromStorage(STORAGE_KEYS.QUESTIONS, INITIAL_QUESTIONS),
      commissions: loadFromStorage(STORAGE_KEYS.COMMISSIONS, INITIAL_COMMISSIONS),
      disputes: loadFromStorage(STORAGE_KEYS.DISPUTES, INITIAL_DISPUTES)
    };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) {
      fn(this.state);
    }
  }

  setState(partial) {
    this.state = { ...this.state, ...partial };
    this.notify();
  }

  getBranchById(branchId) {
    for (const s of this.state.stores) {
      const b = s.branches.find(br => br.id === branchId);
      if (b) return { store: s, branch: b };
    }
    return null;
  }

  getProductById(productId) {
    return this.state.products.find(p => p.id === productId) || null;
  }

  addNotification(title, message, type = 'info') {
    const newNotif = {
      id: 'notif-' + Date.now(),
      title,
      message,
      type,
      read: false,
      timestamp: 'Just now'
    };
    const notifications = [newNotif, ...this.state.notifications].slice(0, 20);
    this.state.notifications = notifications;
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
    showToast(title, message, type);
    this.notify();
  }

  markNotificationRead(id) {
    const notifications = this.state.notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    this.state.notifications = notifications;
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
    this.notify();
  }

  clearAllNotifications() {
    this.state.notifications = [];
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, []);
    this.notify();
  }

  // Product views & Compare
  recordProductView(productId) {
    const viewed = [productId, ...this.state.viewedProductIds.filter(id => id !== productId)].slice(0, 5);
    this.state.viewedProductIds = viewed;
    this.notify();
  }

  toggleCompareProduct(productId) {
    const exists = this.state.compareProductIds.includes(productId);
    let next;
    if (exists) {
      next = this.state.compareProductIds.filter(id => id !== productId);
    } else {
      if (this.state.compareProductIds.length >= 3) {
        showToast('Comparison Limit', 'You can compare up to 3 products side-by-side.', 'warning');
        return;
      }
      next = [...this.state.compareProductIds, productId];
    }
    this.setState({ compareProductIds: next });
  }

  // Inventory actions
  updateProductStock(productId, variantId, branchId, deltaOrExact, isExact = false) {
    const products = this.state.products.map(p => {
      if (p.id !== productId) return p;
      return {
        ...p,
        variants: p.variants.map(v => {
          if (v.id !== variantId) return v;
          const current = v.branchStock[branchId] ?? 0;
          const next = isExact ? Math.max(0, deltaOrExact) : Math.max(0, current + deltaOrExact);
          return {
            ...v,
            branchStock: { ...v.branchStock, [branchId]: next }
          };
        })
      };
    });
    this.state.products = products;
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
    this.notify();
  }

  // Journey A: Reserve & Pick Up (Pending does NOT deduct inventory!)
  createReservation({ product, variantId, branchId, customerName, customerPhone, customerEmail, pickupDate, pickupTimeSlot }) {
    const variant = product.variants.find(v => v.id === variantId) || product.variants[0];
    const info = this.getBranchById(branchId);
    const branch = info ? info.branch : null;
    const priceEgp = variant.branchPriceEgp[branchId] ?? product.basePriceEgp;
    const code = 'FF-RES-' + Math.floor(1000 + Math.random() * 9000);

    const newReservation = {
      id: 'res-' + Date.now(),
      code,
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      variantId: variant.id,
      size: variant.size,
      colorName: variant.colorName,
      quantity: 1,
      storeId: product.storeId,
      storeName: product.storeName,
      branchId,
      branchName: branch ? branch.name : 'Store Branch',
      branchAddress: branch ? branch.address : '',
      priceEgp,
      customerName,
      customerPhone,
      customerEmail,
      pickupDate,
      pickupTimeSlot,
      expiresAt: 'In 24 hours',
      status: 'pending', // Pending -> Approved -> Ready -> QR Verified -> Closed
      qrVerifiedAt: null,
      verifiedByStaff: null,
      outcome: null,
      actualPurchasedEgp: null,
      createdAt: 'Just now'
    };

    const reservations = [newReservation, ...this.state.reservations];
    this.state.reservations = reservations;
    saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations);

    fireConfetti();
    this.addNotification(
      'Reservation Submitted (Pending)',
      `Request ${code} sent to ${newReservation.branchName}. Staff will confirm availability shortly.`,
      'info'
    );
    this.notify();
    return newReservation;
  }

  updateReservationStatus(reservationId, status) {
    const reservations = this.state.reservations.map(r => {
      if (r.id !== reservationId) return r;
      const updates = { status };
      if (status === 'qr_verified') {
        updates.qrVerifiedAt = 'Just now';
        updates.verifiedByStaff = 'Nourhan Adel (Branch Manager)';
      }
      return { ...r, ...updates };
    });
    this.state.reservations = reservations;
    saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations);
    this.addNotification('Reservation Updated', `Reservation status moved to ${status.replace(/_/g, ' ').toUpperCase()}.`, 'info');
    this.notify();
  }

  verifyQrByCode(codeInput) {
    const code = codeInput.trim().toUpperCase();
    const res = this.state.reservations.find(r => r.code.toUpperCase() === code);
    if (!res) {
      showToast('Invalid QR Code', `No reservation found matching ${code}`, 'warning');
      return null;
    }
    if (res.status === 'qr_verified' || res.status === 'closed') {
      showToast('Token Already Used', `QR token ${code} was already verified (single-use policy).`, 'warning');
      return null;
    }
    if (res.status === 'pending' || res.status === 'rejected' || res.status === 'cancelled') {
      showToast('Not Approved Yet', `Reservation ${code} is currently "${res.status}" and must be Approved/Ready first.`, 'warning');
      return null;
    }
    this.updateReservationStatus(res.id, 'qr_verified');
    fireConfetti();
    return res;
  }

  // Record Actual In-Store Purchase (Separate from QR Verification!)
  recordInStorePurchase({ reservationId, actualPurchasedEgp, outcome }) {
    const res = this.state.reservations.find(r => r.id === reservationId);
    if (!res) return;

    const purchasedAmt = Number(actualPurchasedEgp) || 0;
    const isPurchased = outcome !== 'Visited - No Purchase' && purchasedAmt > 0;

    // Update reservation to closed with outcome
    const reservations = this.state.reservations.map(r =>
      r.id === reservationId
        ? {
            ...r,
            status: 'closed',
            outcome: isPurchased ? outcome : 'Visited - No Purchase',
            actualPurchasedEgp: isPurchased ? purchasedAmt : 0
          }
        : r
    );
    this.state.reservations = reservations;
    saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations);

    if (isPurchased) {
      // Deduct stock now that actual purchase happened
      this.updateProductStock(res.productId, res.variantId, res.branchId, -1, false);

      // Generate Commission (Pending for 14-day return buffer)
      const commAmt = Number((purchasedAmt * COMMISSION_RATE).toFixed(2));
      const newComm = {
        id: 'com-' + Date.now(),
        saleId: 'sale-' + Math.floor(100 + Math.random() * 900),
        reservationCode: res.code,
        storeId: res.storeId,
        storeName: res.storeName,
        branchName: res.branchName,
        reservedValueEgp: res.priceEgp,
        actualPurchasedEgp: purchasedAmt,
        commissionRate: COMMISSION_RATE,
        commissionAmountEgp: commAmt,
        status: 'pending',
        bufferEndsIn: '14 days',
        createdAt: 'Just now',
        outcome
      };
      const commissions = [newComm, ...this.state.commissions];
      this.state.commissions = commissions;
      saveToStorage(STORAGE_KEYS.COMMISSIONS, commissions);

      fireConfetti();
      this.addNotification(
        'In-Store Sale Recorded',
        `Sale of ${purchasedAmt} EGP recorded for ${res.code}. Pending commission: ${commAmt} EGP (14-day buffer).`,
        'success'
      );
    } else {
      this.addNotification(
        'Visit Closed (No Purchase)',
        `${res.code} closed as "Visited - No Purchase". No commission generated.`,
        'info'
      );
    }

    this.state.recordingSaleForReservationId = null;
    this.notify();
  }

  // Cart & Journey B: Order & Deliver
  addToCart(item) {
    const existing = this.state.cart.find(c => c.variantId === item.variantId && c.branchId === item.branchId);
    const cart = existing
      ? this.state.cart.map(c =>
          c.variantId === item.variantId && c.branchId === item.branchId
            ? { ...c, quantity: c.quantity + (item.quantity || 1) }
            : c
        )
      : [...this.state.cart, { ...item, quantity: item.quantity || 1 }];
    this.state.cart = cart;
    saveToStorage(STORAGE_KEYS.CART, cart);
    showToast('Added to Bag', `${item.productName} (${item.size}) added from ${item.branchName}`, 'success');
    this.notify();
  }

  removeFromCart(variantId, branchId) {
    const cart = this.state.cart.filter(c => !(c.variantId === variantId && c.branchId === branchId));
    this.state.cart = cart;
    saveToStorage(STORAGE_KEYS.CART, cart);
    this.notify();
  }

  clearCart() {
    this.state.cart = [];
    saveToStorage(STORAGE_KEYS.CART, []);
    this.notify();
  }

  createOrder({ customerName, customerPhone, deliveryAddress, paymentMethod }) {
    if (this.state.cart.length === 0) return null;
    const firstItem = this.state.cart[0];
    const info = this.getBranchById(firstItem.branchId);
    const deliveryFeeEgp = info && info.branch.deliveryFeeEgp ? info.branch.deliveryFeeEgp : 35;
    const subtotalEgp = this.state.cart.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0);
    const totalEgp = subtotalEgp + deliveryFeeEgp;
    const orderNumber = 'FF-ORD-' + Math.floor(1000 + Math.random() * 9000);

    const newOrder = {
      id: 'ord-' + Date.now(),
      orderNumber,
      storeId: info ? info.store.id : 'store-urban-cairo',
      storeName: info ? info.store.name : 'Urban Cairo Apparel',
      items: [...this.state.cart],
      subtotalEgp,
      deliveryFeeEgp,
      totalEgp,
      customerName,
      customerPhone,
      deliveryAddress,
      paymentMethod,
      status: 'pending',
      courierName: 'Assigning nearby rider...',
      estimatedArrival: info ? `${info.branch.estimatedDeliveryMins} mins` : '35 mins',
      createdAt: 'Just now'
    };

    for (const item of this.state.cart) {
      this.updateProductStock(item.productId, item.variantId, item.branchId, -item.quantity, false);
    }

    const orders = [newOrder, ...this.state.orders];
    this.state.orders = orders;
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    this.clearCart();

    fireConfetti();
    this.addNotification('Order Placed!', `Order ${orderNumber} (${totalEgp} EGP) sent to ${firstItem.branchName}.`, 'success');
    this.notify();
    return newOrder;
  }

  updateOrderStatus(orderId, status) {
    const orders = this.state.orders.map(o => {
      if (o.id !== orderId) return o;
      const courierName =
        status === 'shipped' || status === 'out_for_delivery' || status === 'delivered'
          ? 'Karim Hassan (FitFind Express)'
          : o.courierName;
      return { ...o, status, courierName };
    });
    this.state.orders = orders;
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    this.addNotification('Order Status Updated', `Order moved to ${status.replace(/_/g, ' ')}.`, 'info');
    this.notify();
  }

  // Customer Q&A
  submitQuestion(productId, customerName, questionText) {
    const product = this.getProductById(productId);
    if (!product) return;
    const newQ = {
      id: 'qa-' + Date.now(),
      productId,
      productName: product.name,
      storeId: product.storeId,
      customerName: customerName || 'Cairo Shopper',
      question: questionText,
      answer: null,
      status: 'pending',
      createdAt: 'Just now'
    };
    const questions = [newQ, ...this.state.questions];
    this.state.questions = questions;
    saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
    this.addNotification('Question Sent', `Your question about ${product.name} was sent to ${product.storeName}.`, 'success');
    this.notify();
  }

  answerQuestion(questionId, answerText) {
    const questions = this.state.questions.map(q =>
      q.id === questionId ? { ...q, answer: answerText, status: 'answered' } : q
    );
    this.state.questions = questions;
    saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
    this.addNotification('Reply Published', 'Customer notified of your response.', 'success');
    this.notify();
  }

  // AI Unmet Demand 1-Click Restock
  applyRestockSuggestion(unmetId) {
    const unmet = this.state.unmetDemands.find(u => u.id === unmetId);
    if (!unmet) return;

    const product = this.state.products.find(p => p.name === unmet.queryOrItem);
    if (product) {
      const variant = product.variants.find(v => v.size === unmet.size) || product.variants[0];
      let targetBranchId = null;
      for (const s of this.state.stores) {
        const b = s.branches.find(br => br.neighborhood === unmet.neighborhood);
        if (b) {
          targetBranchId = b.id;
          break;
        }
      }
      if (!targetBranchId) targetBranchId = Object.keys(variant.branchStock)[0];
      if (targetBranchId) this.updateProductStock(product.id, variant.id, targetBranchId, 25, true);
    }

    const unmetDemands = this.state.unmetDemands.filter(u => u.id !== unmetId);
    this.state.unmetDemands = unmetDemands;
    saveToStorage(STORAGE_KEYS.UNMET_DEMANDS, unmetDemands);

    fireConfetti();
    this.addNotification('AI Restock Executed', `Restocked 25 units of ${unmet.queryOrItem} (${unmet.size}) in ${unmet.neighborhood}.`, 'success');
    this.notify();
  }

  syncPosErp() {
    const stores = this.state.stores.map(s => ({
      ...s,
      inventoryIntegration: {
        ...s.inventoryIntegration,
        lastSyncAt: 'Just now',
        status: 'healthy'
      }
    }));
    this.state.stores = stores;
    saveToStorage(STORAGE_KEYS.STORES, stores);
    this.addNotification('POS Connector Synced', 'Read-only inventory sync completed across all Cairo branches.', 'success');
    this.notify();
  }

  importCsvProducts(newProducts) {
    const products = [...newProducts, ...this.state.products];
    this.state.products = products;
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
    fireConfetti();
    this.addNotification('CSV Bulk Import Complete', `Validated & imported ${newProducts.length} new products.`, 'success');
    this.notify();
  }

  // Demo Requests & Admin Actions
  submitDemoRequest(data) {
    const req = {
      ...data,
      id: 'demo-req-' + Date.now(),
      status: 'pending',
      submittedAt: 'Just now'
    };
    const demoRequests = [req, ...this.state.demoRequests];
    this.state.demoRequests = demoRequests;
    saveToStorage(STORAGE_KEYS.DEMO_REQUESTS, demoRequests);
    fireConfetti();
    this.addNotification('Demo Request Received', `Thank you, ${data.businessName}! FitFind admin team will contact you.`, 'success');
    this.notify();
  }

  approveDemoRequest(id) {
    const token = 'tok_ff_' + Math.random().toString(36).substring(2, 8);
    const demoRequests = this.state.demoRequests.map(r =>
      r.id === id
        ? { ...r, status: 'approved', inviteToken: token, notes: 'Verified during onboarding. Owner invitation sent.' }
        : r
    );
    this.state.demoRequests = demoRequests;
    saveToStorage(STORAGE_KEYS.DEMO_REQUESTS, demoRequests);
    fireConfetti();
    this.addNotification('Retailer Approved', `Owner invitation token ${token} dispatched.`, 'success');
    this.notify();
  }

  rejectDemoRequest(id) {
    const demoRequests = this.state.demoRequests.map(r =>
      r.id === id ? { ...r, status: 'rejected', notes: 'Request declined during review.' } : r
    );
    this.state.demoRequests = demoRequests;
    saveToStorage(STORAGE_KEYS.DEMO_REQUESTS, demoRequests);
    this.addNotification('Request Declined', 'Retailer demo request marked as declined.', 'warning');
    this.notify();
  }

  settleCommission(id) {
    const commissions = this.state.commissions.map(c =>
      c.id === id ? { ...c, status: 'settled', bufferEndsIn: 'Settled' } : c
    );
    this.state.commissions = commissions;
    saveToStorage(STORAGE_KEYS.COMMISSIONS, commissions);
    this.addNotification('Commission Settled', 'Commission ledger updated to Settled.', 'success');
    this.notify();
  }

  reverseCommission(id) {
    const commissions = this.state.commissions.map(c =>
      c.id === id ? { ...c, status: 'reversed', bufferEndsIn: 'Reversed (Return)' } : c
    );
    this.state.commissions = commissions;
    saveToStorage(STORAGE_KEYS.COMMISSIONS, commissions);
    this.addNotification('Commission Reversed', 'Commission reversed due to customer return.', 'info');
    this.notify();
  }

  toggleSubscriptionTier(storeId) {
    const stores = this.state.stores.map(s => {
      if (s.id !== storeId) return s;
      const nextTier = s.subscription.tier === 'pro' ? 'free' : 'pro';
      return {
        ...s,
        subscription: nextTier === 'pro'
          ? {
              plan: 'Pro Growth',
              tier: 'pro',
              priceEgp: 1200,
              billingCycle: 'Monthly',
              status: 'active',
              renewsAt: 'Dec 28, 2026',
              features: ['Featured Store Placement', 'AI Demand Forecasting', 'AI Retail Assistant', 'Unlimited POS Sync']
            }
          : {
              plan: 'Free Basic Listing',
              tier: 'free',
              priceEgp: 0,
              billingCycle: 'Free',
              status: 'active',
              renewsAt: 'N/A',
              features: ['Public Store Profile', 'Branch Inventory', 'Reserve & Pick Up']
            }
      };
    });
    this.state.stores = stores;
    saveToStorage(STORAGE_KEYS.STORES, stores);
    this.addNotification('Subscription Updated', 'Store subscription tier updated.', 'info');
    this.notify();
  }

  resolveDispute(id) {
    const disputes = this.state.disputes.map(d =>
      d.id === id ? { ...d, status: 'resolved' } : d
    );
    this.state.disputes = disputes;
    saveToStorage(STORAGE_KEYS.DISPUTES, disputes);
    this.addNotification('Dispute Resolved', 'Commission adjustment & dispute closed.', 'success');
    this.notify();
  }

  // First-time Customer Sign-Up & Preferences
  registerCustomer({ name, email, phone }) {
    const user = {
      name,
      email,
      phone,
      signedIn: true,
      hasCompletedPreferences: false,
      preferences: null
    };
    this.state.customerUser = user;
    saveToStorage(STORAGE_KEYS.CUSTOMER_USER, user);
    this.state.isAuthModalOpen = false;
    // Trigger the preferences pop-up immediately on first sign-up!
    this.state.isPreferencesModalOpen = true;
    this.addNotification('Account Created', `Welcome to FitFind, ${name}! Tell us your style preferences.`, 'success');
    this.notify();
  }

  saveCustomerPreferences(preferences) {
    const current = this.state.customerUser || {
      name: 'Cairo Shopper',
      email: 'shopper@cairo.eg',
      phone: '+20 100 000 0000',
      signedIn: true
    };
    const updatedUser = {
      ...current,
      hasCompletedPreferences: true,
      preferences
    };
    this.state.customerUser = updatedUser;
    saveToStorage(STORAGE_KEYS.CUSTOMER_USER, updatedUser);

    if (preferences.neighborhood) {
      this.state.customerNeighborhood = preferences.neighborhood;
    }
    if (preferences.maxBudgetEgp) {
      this.state.catalogMaxPrice = preferences.maxBudgetEgp;
    }

    this.state.isPreferencesModalOpen = false;
    if (this.state.persona === 'landing') {
      this.state.persona = 'customer';
    }
    fireConfetti();
    this.addNotification('Preferences Saved', 'Your FitFind catalog and AI recommendations are now personalized.', 'success');
    this.notify();
  }

  signOutCustomer() {
    this.state.customerUser = null;
    localStorage.removeItem(STORAGE_KEYS.CUSTOMER_USER);
    this.addNotification('Signed Out', 'You are now browsing as a guest.', 'info');
    this.notify();
  }

  resetDemoData() {
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }
}

export const store = new FitFindStore();

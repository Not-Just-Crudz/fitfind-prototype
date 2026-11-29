// FitFind - Plain Vanilla JS Reactive State Store
import {
  INITIAL_STORES,
  INITIAL_PRODUCTS,
  INITIAL_DEMO_REQUESTS,
  INITIAL_UNMET_DEMAND
} from './data.js';
import { showToast, fireConfetti } from './utils.js';

const STORAGE_KEYS = {
  STORES: 'fitfind_vjs_stores',
  PRODUCTS: 'fitfind_vjs_products',
  RESERVATIONS: 'fitfind_vjs_reservations',
  ORDERS: 'fitfind_vjs_orders',
  CART: 'fitfind_vjs_cart',
  DEMO_REQUESTS: 'fitfind_vjs_demo_requests',
  UNMET_DEMANDS: 'fitfind_vjs_unmet_demands',
  NOTIFICATIONS: 'fitfind_vjs_notifications'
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
    status: 'confirmed',
    createdAt: '1 hour ago'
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
      apartment: 'Apt 8',
      notes: 'Call upon arrival'
    },
    paymentMethod: 'cash_on_delivery',
    status: 'out_for_delivery',
    courierName: 'Karim Hassan (FitFind Express)',
    estimatedArrival: '22 mins',
    createdAt: '45 mins ago'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'AI Unmet Demand Alert',
    message: '194 shoppers in Nasr City searched for Size L Black Hoodie while stock was 0.',
    type: 'warning',
    read: false,
    timestamp: '10 mins ago'
  },
  {
    id: 'notif-2',
    title: 'POS Webhook Connected',
    message: 'Odoo ERP v16 synced 148 SKUs across 4 Cairo branches.',
    type: 'success',
    read: false,
    timestamp: '12 mins ago'
  }
];

class FitFindStore {
  constructor() {
    this.listeners = new Set();

    this.state = {
      persona: 'landing', // 'landing' | 'customer' | 'retailer' | 'admin'
      customerNeighborhood: 'Nasr City',
      catalogCategory: 'all',
      catalogSearch: '',
      catalogSizeFilter: 'all',
      catalogMaxPrice: 1500,

      // Retailer dashboard state
      retailerTab: 'overview',
      retailerSelectedStoreId: 'store-urban-cairo',
      retailerBranchFilter: 'all',
      copilotMessages: [
        {
          role: 'assistant',
          text: 'Hello! I am your FitFind Merchant Copilot. I monitor live Cairo neighborhood demand, branch stockouts, and pricing across your 4 branches. Ask me anything about restocking or demand trends.'
        }
      ],

      // Modals & Drawers
      selectedProductId: null,
      tryOnProductId: null,
      reservationContext: null, // { productId, variantId, branchId }
      isCheckoutOpen: false,
      isCartOpen: false,
      isNotificationsOpen: false,
      isDemoRequestOpen: false,
      activeTracker: null, // { type: 'reservation' | 'order', id: string }

      // Persisted entities
      stores: loadFromStorage(STORAGE_KEYS.STORES, INITIAL_STORES),
      products: loadFromStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS),
      reservations: loadFromStorage(STORAGE_KEYS.RESERVATIONS, DEFAULT_RESERVATIONS),
      orders: loadFromStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS),
      cart: loadFromStorage(STORAGE_KEYS.CART, []),
      demoRequests: loadFromStorage(STORAGE_KEYS.DEMO_REQUESTS, INITIAL_DEMO_REQUESTS),
      unmetDemands: loadFromStorage(STORAGE_KEYS.UNMET_DEMANDS, INITIAL_UNMET_DEMAND),
      notifications: loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS)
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

  persistAll() {
    saveToStorage(STORAGE_KEYS.STORES, this.state.stores);
    saveToStorage(STORAGE_KEYS.PRODUCTS, this.state.products);
    saveToStorage(STORAGE_KEYS.RESERVATIONS, this.state.reservations);
    saveToStorage(STORAGE_KEYS.ORDERS, this.state.orders);
    saveToStorage(STORAGE_KEYS.CART, this.state.cart);
    saveToStorage(STORAGE_KEYS.DEMO_REQUESTS, this.state.demoRequests);
    saveToStorage(STORAGE_KEYS.UNMET_DEMANDS, this.state.unmetDemands);
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, this.state.notifications);
  }

  // Helpers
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
            branchStock: {
              ...v.branchStock,
              [branchId]: next
            }
          };
        })
      };
    });
    this.state.products = products;
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
    this.notify();
  }

  // Journey A: Reserve & Pick Up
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
      status: 'confirmed',
      createdAt: 'Just now'
    };

    // Decrement branch stock
    this.updateProductStock(product.id, variant.id, branchId, -1, false);

    const reservations = [newReservation, ...this.state.reservations];
    this.state.reservations = reservations;
    saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations);

    fireConfetti();
    this.addNotification(
      'Reservation Confirmed!',
      `${product.name} (${variant.size}) held at ${newReservation.branchName}. Code: ${code}`,
      'success'
    );
    this.notify();
    return newReservation;
  }

  updateReservationStatus(reservationId, status) {
    const reservations = this.state.reservations.map(r =>
      r.id === reservationId ? { ...r, status } : r
    );
    this.state.reservations = reservations;
    saveToStorage(STORAGE_KEYS.RESERVATIONS, reservations);
    this.addNotification('Reservation Updated', `Reservation marked as ${status.replace('_', ' ')}.`, 'info');
    this.notify();
  }

  // Cart & Journey B: Order & Deliver
  addToCart(item) {
    const existing = this.state.cart.find(
      c => c.variantId === item.variantId && c.branchId === item.branchId
    );
    let cart;
    if (existing) {
      cart = this.state.cart.map(c =>
        c.variantId === item.variantId && c.branchId === item.branchId
          ? { ...c, quantity: c.quantity + (item.quantity || 1) }
          : c
      );
    } else {
      cart = [...this.state.cart, { ...item, quantity: item.quantity || 1 }];
    }
    this.state.cart = cart;
    saveToStorage(STORAGE_KEYS.CART, cart);
    showToast('Added to Bag', `${item.productName} (${item.size}) added from ${item.branchName}`, 'success');
    this.notify();
  }

  removeFromCart(variantId, branchId) {
    const cart = this.state.cart.filter(
      c => !(c.variantId === variantId && c.branchId === branchId)
    );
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
      status: 'placed',
      courierName: 'Assigning nearby rider...',
      estimatedArrival: info ? `${info.branch.estimatedDeliveryMins} mins` : '35 mins',
      createdAt: 'Just now'
    };

    // Decrement stock for each item
    for (const item of this.state.cart) {
      this.updateProductStock(item.productId, item.variantId, item.branchId, -item.quantity, false);
    }

    const orders = [newOrder, ...this.state.orders];
    this.state.orders = orders;
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    this.clearCart();

    fireConfetti();
    this.addNotification(
      'Order Placed!',
      `Order ${orderNumber} (${totalEgp} EGP) sent to ${firstItem.branchName}.`,
      'success'
    );
    this.notify();
    return newOrder;
  }

  updateOrderStatus(orderId, status) {
    const orders = this.state.orders.map(o => {
      if (o.id !== orderId) return o;
      const courierName =
        status === 'out_for_delivery' || status === 'delivered'
          ? 'Karim Hassan (FitFind Express)'
          : o.courierName;
      return { ...o, status, courierName };
    });
    this.state.orders = orders;
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    this.addNotification('Order Status Updated', `Order moved to ${status.replace(/_/g, ' ')}.`, 'info');
    this.notify();
  }

  // AI Unmet Demand 1-Click Restock
  applyRestockSuggestion(unmetId) {
    const unmet = this.state.unmetDemands.find(u => u.id === unmetId);
    if (!unmet) return;

    // Find matching product and variant
    const product = this.state.products.find(p => p.name === unmet.queryOrItem);
    if (product) {
      const variant = product.variants.find(v => v.size === unmet.size) || product.variants[0];
      // Find branch matching neighborhood
      let targetBranchId = null;
      for (const s of this.state.stores) {
        const b = s.branches.find(br => br.neighborhood === unmet.neighborhood);
        if (b) {
          targetBranchId = b.id;
          break;
        }
      }
      if (!targetBranchId) {
        targetBranchId = Object.keys(variant.branchStock)[0];
      }
      if (targetBranchId) {
        this.updateProductStock(product.id, variant.id, targetBranchId, 25, true);
      }
    }

    const unmetDemands = this.state.unmetDemands.filter(u => u.id !== unmetId);
    this.state.unmetDemands = unmetDemands;
    saveToStorage(STORAGE_KEYS.UNMET_DEMANDS, unmetDemands);

    fireConfetti();
    this.addNotification(
      'AI Restock Executed',
      `Restocked 25 units of ${unmet.queryOrItem} (${unmet.size}) in ${unmet.neighborhood}.`,
      'success'
    );
    this.notify();
  }

  // POS Sync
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
    this.addNotification('POS Webhook Synced', 'All Cairo branch stock levels synchronized via Odoo ERP.', 'success');
    this.notify();
  }

  // CSV Import
  importCsvProducts(newProducts) {
    const products = [...newProducts, ...this.state.products];
    this.state.products = products;
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
    fireConfetti();
    this.addNotification('CSV Catalog Imported', `Added ${newProducts.length} new products to live catalog.`, 'success');
    this.notify();
  }

  // Demo Requests & Admin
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
    this.addNotification('Demo Request Received', `Thank you, ${data.businessName}! FitFind team will review shortly.`, 'success');
    this.notify();
  }

  approveDemoRequest(id) {
    const token = 'tok_ff_' + Math.random().toString(36).substring(2, 8);
    const demoRequests = this.state.demoRequests.map(r =>
      r.id === id
        ? { ...r, status: 'approved', inviteToken: token, notes: 'Approved by FitFind Admin. Store Owner invite dispatched.' }
        : r
    );
    this.state.demoRequests = demoRequests;
    saveToStorage(STORAGE_KEYS.DEMO_REQUESTS, demoRequests);
    fireConfetti();
    this.addNotification('Retailer Approved', `Organization created & invite token ${token} dispatched.`, 'success');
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

  resetDemoData() {
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }
}

export const store = new FitFindStore();

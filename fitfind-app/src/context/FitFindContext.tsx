import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Store, 
  Product, 
  Reservation, 
  Order, 
  OrderItem, 
  ReservationStatus, 
  OrderStatus, 
  DemoRequest, 
  UnmetDemandInsight, 
  AppNotification 
} from '../types';
import { 
  INITIAL_STORES, 
  INITIAL_PRODUCTS, 
  INITIAL_DEMO_REQUESTS, 
  INITIAL_UNMET_DEMAND 
} from '../data/mockData';

type Persona = 'customer' | 'retailer' | 'admin' | 'landing';

interface FitFindContextType {
  persona: Persona;
  setPersona: (p: Persona) => void;
  customerNeighborhood: string;
  setCustomerNeighborhood: (n: string) => void;
  stores: Store[];
  products: Product[];
  reservations: Reservation[];
  orders: Order[];
  cart: OrderItem[];
  demoRequests: DemoRequest[];
  unmetDemands: UnmetDemandInsight[];
  notifications: AppNotification[];
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (p: Product | null) => void;
  selectedTryOnProduct: Product | null;
  setSelectedTryOnProduct: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  activeTracker: { type: 'reservation' | 'order'; id: string } | null;
  setActiveTracker: (tracker: { type: 'reservation' | 'order'; id: string } | null) => void;
  
  // Actions
  updateProductStock: (productId: string, variantId: string, branchId: string, deltaOrExact: number, isExact?: boolean) => void;
  createReservation: (data: {
    product: Product;
    variantId: string;
    branchId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    pickupDate: string;
    pickupTimeSlot: string;
  }) => Reservation;
  updateReservationStatus: (reservationId: string, status: ReservationStatus) => void;
  addToCart: (item: OrderItem) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
  createOrder: (data: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: {
      district: string;
      street: string;
      building: string;
      apartment: string;
      notes?: string;
    };
    paymentMethod: 'cash_on_delivery' | 'card_on_delivery' | 'online_card';
  }) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  submitDemoRequest: (data: Omit<DemoRequest, 'id' | 'status' | 'submittedAt'>) => void;
  approveDemoRequest: (id: string) => void;
  rejectDemoRequest: (id: string) => void;
  recordSearchQuery: (query: string, category?: string, size?: string) => void;
  applyRestockSuggestion: (unmetId: string) => void;
  syncPosErp: () => void;
  importCsvProducts: (newProducts: Product[]) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
}

const FitFindContext = createContext<FitFindContextType | undefined>(undefined);

export const FitFindProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persona, setPersona] = useState<Persona>('landing');
  const [customerNeighborhood, setCustomerNeighborhood] = useState<string>('Nasr City');

  const [stores, setStores] = useState<Store[]>(() => {
    const saved = localStorage.getItem('fitfind_stores');
    return saved ? JSON.parse(saved) : INITIAL_STORES;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fitfind_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('fitfind_reservations');
    if (saved) return JSON.parse(saved);
    return [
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
        branchAddress: 'Level 3, Phase 1, Citystars Mall',
        priceEgp: 650,
        customerName: 'Ahmed Talaat',
        customerPhone: '+20 100 445 1199',
        customerEmail: 'ahmed.talaat@gmail.com',
        pickupDate: 'Today, Nov 16',
        pickupTimeSlot: '6:00 PM - 8:00 PM',
        expiresAt: 'In 21 hours',
        status: 'confirmed',
        createdAt: '1 hour ago'
      }
    ];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('fitfind_orders');
    if (saved) return JSON.parse(saved);
    return [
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
        customerPhone: '+20 112 998 7766',
        deliveryAddress: {
          district: 'Nasr City',
          street: 'Makram Ebeid St.',
          building: 'Tower 4',
          apartment: 'Apt 602',
          notes: 'Call on arrival please'
        },
        paymentMethod: 'cash_on_delivery',
        status: 'out_for_delivery',
        courierName: 'Captain Mostafa (FitFind Delivery Express)',
        courierPhone: '+20 109 432 1100',
        estimatedDeliveryTime: 'In ~25 minutes',
        createdAt: '2 hours ago',
        statusTimeline: [
          { status: 'pending', timestamp: '2:15 PM', note: 'Customer placed order via FitFind' },
          { status: 'confirmed', timestamp: '2:20 PM', note: 'Store confirmed stock availability' },
          { status: 'preparing', timestamp: '2:30 PM', note: 'Packed at Citystars Branch' },
          { status: 'out_for_delivery', timestamp: '3:05 PM', note: 'Courier picked up package' }
        ]
      }
    ];
  });

  const [cart, setCart] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('fitfind_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [demoRequests, setDemoRequests] = useState<DemoRequest[]>(() => {
    const saved = localStorage.getItem('fitfind_demo_requests');
    return saved ? JSON.parse(saved) : INITIAL_DEMO_REQUESTS;
  });

  const [unmetDemands, setUnmetDemands] = useState<UnmetDemandInsight[]>(() => {
    const saved = localStorage.getItem('fitfind_unmet');
    return saved ? JSON.parse(saved) : INITIAL_UNMET_DEMAND;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      targetRole: 'retailer',
      title: 'AI Unmet Demand Radar Alert',
      message: 'High search volume (194 hits) for Black Raw Edge Hoodie (Size L) in Nasr City with 0 units in stock!',
      type: 'alert',
      timestamp: '10m ago',
      read: false
    },
    {
      id: 'notif-2',
      targetRole: 'customer',
      title: 'Reservation Confirmed',
      message: 'Your reservation FF-RES-4912 is ready for pickup at Citystars Branch!',
      type: 'success',
      timestamp: '1h ago',
      read: false
    }
  ]);

  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [selectedTryOnProduct, setSelectedTryOnProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [activeTracker, setActiveTracker] = useState<{ type: 'reservation' | 'order'; id: string } | null>(null);

  // Persistence effects
  useEffect(() => {
    localStorage.setItem('fitfind_stores', JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    localStorage.setItem('fitfind_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fitfind_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('fitfind_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fitfind_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fitfind_demo_requests', JSON.stringify(demoRequests));
  }, [demoRequests]);

  useEffect(() => {
    localStorage.setItem('fitfind_unmet', JSON.stringify(unmetDemands));
  }, [unmetDemands]);

  // Adjust stock
  const updateProductStock = (productId: string, variantId: string, branchId: string, deltaOrExact: number, isExact = false) => {
    setProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      return {
        ...p,
        variants: p.variants.map(v => {
          if (v.id !== variantId) return v;
          const current = v.branchStock[branchId] || 0;
          const updated = isExact ? Math.max(0, deltaOrExact) : Math.max(0, current + deltaOrExact);
          return {
            ...v,
            branchStock: {
              ...v.branchStock,
              [branchId]: updated
            }
          };
        })
      };
    }));
  };

  // Create Reservation
  const createReservation = (data: {
    product: Product;
    variantId: string;
    branchId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    pickupDate: string;
    pickupTimeSlot: string;
  }): Reservation => {
    const variant = data.product.variants.find(v => v.id === data.variantId) || data.product.variants[0];
    const store = stores.find(s => s.id === data.product.storeId) || stores[0];
    const branch = store.branches.find(b => b.id === data.branchId) || store.branches[0];
    const price = variant.branchPriceEgp[data.branchId] || data.product.basePriceEgp;

    const code = `FF-RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRes: Reservation = {
      id: `res-${Date.now()}`,
      code,
      productId: data.product.id,
      productName: data.product.name,
      productImage: data.product.imageUrl,
      variantId: variant.id,
      size: variant.size,
      colorName: variant.colorName,
      storeId: store.id,
      storeName: store.name,
      branchId: branch.id,
      branchName: branch.name,
      branchAddress: branch.address,
      priceEgp: price,
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      customerEmail: data.customerEmail,
      pickupDate: data.pickupDate,
      pickupTimeSlot: data.pickupTimeSlot,
      expiresAt: 'In 24 hours',
      status: 'confirmed',
      createdAt: 'Just now'
    };

    setReservations(prev => [newRes, ...prev]);

    // Deduct stock for hold
    updateProductStock(data.product.id, variant.id, branch.id, -1);

    // Retailer Notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'New In-Store Reservation Received!',
        message: `${data.customerName} reserved ${data.product.name} (${variant.size}) at ${branch.name}.`,
        type: 'info',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);

    return newRes;
  };

  const updateReservationStatus = (reservationId: string, status: ReservationStatus) => {
    setReservations(prev => prev.map(r => r.id === reservationId ? { ...r, status } : r));
  };

  // Cart operations
  const addToCart = (item: OrderItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.variantId === item.variantId && i.branchId === item.branchId);
      if (existing) {
        return prev.map(i => i.variantId === item.variantId && i.branchId === item.branchId ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (variantId: string) => {
    setCart(prev => prev.filter(i => i.variantId !== variantId));
  };

  const clearCart = () => setCart([]);

  // Create Order
  const createOrder = (data: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: {
      district: string;
      street: string;
      building: string;
      apartment: string;
      notes?: string;
    };
    paymentMethod: 'cash_on_delivery' | 'card_on_delivery' | 'online_card';
  }): Order | null => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((sum, item) => sum + (item.priceEgp * item.quantity), 0);
    const deliveryFee = 35; // standard Cairo courier fee
    const total = subtotal + deliveryFee;
    const orderNumber = `FF-ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      storeId: 'store-urban-cairo',
      storeName: 'Urban Cairo Apparel',
      items: [...cart],
      subtotalEgp: subtotal,
      deliveryFeeEgp: deliveryFee,
      totalEgp: total,
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      deliveryAddress: data.deliveryAddress,
      paymentMethod: data.paymentMethod,
      status: 'pending',
      courierName: 'FitFind Swift Courier Team',
      estimatedDeliveryTime: 'Today within 45 - 60 mins',
      createdAt: 'Just now',
      statusTimeline: [
        { status: 'pending', timestamp: 'Just now', note: 'Order placed by customer via FitFind' }
      ]
    };

    // Deduct stock for all items
    cart.forEach(item => {
      updateProductStock(item.productId, item.variantId, item.branchId, -item.quantity);
    });

    setOrders(prev => [newOrder, ...prev]);
    clearCart();

    // Retailer notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'New Delivery Order Received!',
        message: `Order #${orderNumber} for EGP ${total.toLocaleString()} from ${data.customerName}.`,
        type: 'success',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const timelineEntry = {
        status,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        note: note || `Order status updated to ${status}`
      };
      return {
        ...o,
        status,
        statusTimeline: [...o.statusTimeline, timelineEntry]
      };
    }));
  };

  // Demo requests
  const submitDemoRequest = (data: Omit<DemoRequest, 'id' | 'status' | 'submittedAt'>) => {
    const newReq: DemoRequest = {
      ...data,
      id: `demo-${Date.now()}`,
      status: 'pending',
      submittedAt: 'Just now'
    };
    setDemoRequests(prev => [newReq, ...prev]);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'admin',
        title: 'New Retailer Demo Request',
        message: `${data.businessName} (${data.businessType}) submitted a demo request.`,
        type: 'info',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const approveDemoRequest = (id: string) => {
    setDemoRequests(prev => prev.map(r => {
      if (r.id !== id) return r;
      return {
        ...r,
        status: 'approved',
        inviteToken: `tok_ff_${Math.random().toString(36).substring(2, 8)}`,
        notes: 'Approved by FitFind Admin. Organization created.'
      };
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'Organization Approved!',
        message: 'Your FitFind retail organization was approved. Owner invitation token activated.',
        type: 'success',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const rejectDemoRequest = (id: string) => {
    setDemoRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
  };

  // Tracking unmet search queries
  const recordSearchQuery = (query: string, category?: string, size?: string) => {
    if (!query || query.length < 3) return;
    setUnmetDemands(prev => {
      const match = prev.find(u => u.queryOrItem.toLowerCase().includes(query.toLowerCase()));
      if (match) {
        return prev.map(u => u.id === match.id ? { 
          ...u, 
          searchImpressions: u.searchImpressions + 1,
          unmetDemandScore: Math.min(100, u.unmetDemandScore + 2),
          estimatedLostRevenueEgp: u.estimatedLostRevenueEgp + 650
        } : u);
      }
      return prev;
    });
  };

  // Restock suggestion
  const applyRestockSuggestion = (unmetId: string) => {
    const target = unmetDemands.find(u => u.id === unmetId);
    if (!target) return;
    
    // Find matching product and restock
    const product = products.find(p => p.name.includes(target.queryOrItem) || target.queryOrItem.includes(p.name));
    if (product) {
      const variant = product.variants.find(v => v.size === target.size) || product.variants[0];
      const branchId = 'branch-nasr-city'; // main branch
      updateProductStock(product.id, variant.id, branchId, 30);
    }

    setUnmetDemands(prev => prev.map(u => u.id === unmetId ? {
      ...u,
      currentStock: 30,
      unmetDemandScore: 15,
      aiRestockRecommendation: '✓ Restocked 30 units at Nasr City branch via AI suggestion.'
    } : u));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'Restock Action Executed',
        message: `Restocked 30 units for "${target.queryOrItem}" (${target.size}) to meet local demand.`,
        type: 'success',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const syncPosErp = () => {
    setStores(prev => prev.map(s => {
      if (s.id !== 'store-urban-cairo') return s;
      return {
        ...s,
        inventoryIntegration: {
          ...s.inventoryIntegration,
          lastSyncAt: 'Just now (Synced 148 SKUs)',
          status: 'healthy'
        }
      };
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'POS Sync Succeeded',
        message: 'Synchronized 148 SKUs across 4 branches via Odoo ERP webhook.',
        type: 'success',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const importCsvProducts = (newProducts: Product[]) => {
    setProducts(prev => [...newProducts, ...prev]);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        targetRole: 'retailer',
        title: 'CSV Catalog Ingest Complete',
        message: `Successfully imported ${newProducts.length} new products from CSV.`,
        type: 'success',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <FitFindContext.Provider value={{
      persona,
      setPersona,
      customerNeighborhood,
      setCustomerNeighborhood,
      stores,
      products,
      reservations,
      orders,
      cart,
      demoRequests,
      unmetDemands,
      notifications,
      selectedProductForModal,
      setSelectedProductForModal,
      selectedTryOnProduct,
      setSelectedTryOnProduct,
      isCartOpen,
      setIsCartOpen,
      isNotificationsOpen,
      setIsNotificationsOpen,
      activeTracker,
      setActiveTracker,
      updateProductStock,
      createReservation,
      updateReservationStatus,
      addToCart,
      removeFromCart,
      clearCart,
      createOrder,
      updateOrderStatus,
      submitDemoRequest,
      approveDemoRequest,
      rejectDemoRequest,
      recordSearchQuery,
      applyRestockSuggestion,
      syncPosErp,
      importCsvProducts,
      markNotificationRead,
      clearAllNotifications,
    }}>
      {children}
    </FitFindContext.Provider>
  );
};

export const useFitFind = () => {
  const context = useContext(FitFindContext);
  if (!context) {
    throw new Error('useFitFind must be used within a FitFindProvider');
  }
  return context;
};


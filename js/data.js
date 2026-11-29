// FitFind - Plain Vanilla JS Mock Data (Cairo Fashion Ecosystem)

export const CAIRO_NEIGHBORHOODS = [
  'Nasr City',
  'New Cairo',
  'Maadi',
  'Heliopolis',
  'Zamalek',
  '6th of October'
];

export const CATEGORIES = [
  { id: 'all', name: 'All Pieces' },
  { id: 'hoodies', name: 'Hoodies' },
  { id: 't-shirts', name: 'T-Shirts' },
  { id: 'pants', name: 'Pants & Cargo' },
  { id: 'jackets', name: 'Jackets' },
  { id: 'shoes', name: 'Footwear' }
];

export const INITIAL_STORES = [
  {
    id: 'store-urban-cairo',
    name: 'Urban Cairo Apparel',
    tagline: 'Contemporary Egyptian Streetwear & Casual Essentials',
    logo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=200&q=80',
    ownerEmail: 'karim@urbancairo.eg',
    status: 'active',
    branches: [
      {
        id: 'branch-nasr-city',
        storeId: 'store-urban-cairo',
        name: 'Citystars Branch',
        neighborhood: 'Nasr City',
        city: 'Cairo',
        address: 'Level 3, Phase 1, Citystars Mall, Omar Ibn El-Khattab St',
        distanceKm: 1.8,
        phone: '+20 102 345 6789',
        openingHours: '10:00 AM - 11:30 PM',
        deliveryAvailable: true,
        deliveryFeeEgp: 35,
        estimatedDeliveryMins: 35,
        pickupAvailable: true,
        pickupReadyMins: 45
      },
      {
        id: 'branch-new-cairo',
        storeId: 'store-urban-cairo',
        name: '5A by The Waterway',
        neighborhood: 'New Cairo',
        city: 'Cairo',
        address: 'Building B3, 5A Commercial Complex, Ring Road, Tagamoa',
        distanceKm: 6.4,
        phone: '+20 109 876 5432',
        openingHours: '10:00 AM - 12:00 AM',
        deliveryAvailable: true,
        deliveryFeeEgp: 45,
        estimatedDeliveryMins: 40,
        pickupAvailable: true,
        pickupReadyMins: 30
      },
      {
        id: 'branch-maadi',
        storeId: 'store-urban-cairo',
        name: 'Degla Road 213',
        neighborhood: 'Maadi',
        city: 'Cairo',
        address: '14 Street 213, Degla, Maadi',
        distanceKm: 9.1,
        phone: '+20 111 234 5678',
        openingHours: '11:00 AM - 11:00 PM',
        deliveryAvailable: true,
        deliveryFeeEgp: 50,
        estimatedDeliveryMins: 55,
        pickupAvailable: true,
        pickupReadyMins: 60
      },
      {
        id: 'branch-zamalek',
        storeId: 'store-urban-cairo',
        name: 'Brazil St. Boutique',
        neighborhood: 'Zamalek',
        city: 'Cairo',
        address: '26 Brazil Street, Ground Floor, Zamalek',
        distanceKm: 12.3,
        phone: '+20 100 998 8776',
        openingHours: '11:00 AM - 10:30 PM',
        deliveryAvailable: false,
        deliveryFeeEgp: 0,
        estimatedDeliveryMins: 0,
        pickupAvailable: true,
        pickupReadyMins: 30
      }
    ],
    inventoryIntegration: {
      type: 'pos_api',
      systemName: 'Odoo ERP v16 POS',
      status: 'healthy',
      lastSyncAt: '12 minutes ago',
      syncMode: 'Real-time Webhook',
      totalSyncedSkus: 148
    }
  },
  {
    id: 'store-nile-threads',
    name: 'Nile Threads & Co.',
    tagline: '100% Premium Egyptian Cotton Essentials',
    logo: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=200&q=80',
    ownerEmail: 'farah@nilethreads.com',
    status: 'active',
    branches: [
      {
        id: 'branch-nt-heliopolis',
        storeId: 'store-nile-threads',
        name: 'Korba Heritage Store',
        neighborhood: 'Heliopolis',
        city: 'Cairo',
        address: '18 Baghdad Street, Korba, Heliopolis',
        distanceKm: 3.2,
        phone: '+20 120 445 9901',
        openingHours: '10:00 AM - 11:00 PM',
        deliveryAvailable: true,
        deliveryFeeEgp: 30,
        estimatedDeliveryMins: 30,
        pickupAvailable: true,
        pickupReadyMins: 30
      },
      {
        id: 'branch-nt-new-cairo',
        storeId: 'store-nile-threads',
        name: 'Point 90 Mall',
        neighborhood: 'New Cairo',
        city: 'Cairo',
        address: 'Opposite AUC Gate 5, Point 90 Mall, First Floor',
        distanceKm: 7.8,
        phone: '+20 120 445 9902',
        openingHours: '10:30 AM - 11:30 PM',
        deliveryAvailable: true,
        deliveryFeeEgp: 40,
        estimatedDeliveryMins: 45,
        pickupAvailable: true,
        pickupReadyMins: 40
      }
    ],
    inventoryIntegration: {
      type: 'csv_upload',
      systemName: 'FitFind CSV Catalog Ingest',
      status: 'healthy',
      lastSyncAt: '2 hours ago',
      syncMode: 'Manual CSV',
      totalSyncedSkus: 64
    }
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-oversized-black-hoodie',
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=100&q=80',
    name: 'Heavyweight Raw Edge Oversized Hoodie',
    category: 'hoodies',
    brand: 'Urban Cairo',
    description: '480 GSM French Terry cotton hoodie with dropped shoulders, double-lined hood, and subtle tonal embroidery. Engineered for comfort and drape in Cairo weather.',
    basePriceEgp: 650,
    rating: 4.8,
    reviewCount: 42,
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'
    ],
    garmentType: 'top',
    tags: ['Streetwear', 'Heavyweight', 'Oversized', 'Winter26'],
    viewsCount: 1420,
    tryOnCount: 310,
    variants: [
      {
        id: 'var-hd-blk-s',
        productId: 'prod-oversized-black-hoodie',
        size: 'S',
        colorName: 'Pitch Black',
        colorHex: '#18181b',
        sku: 'UC-HD-BLK-S',
        branchStock: {
          'branch-nasr-city': 5,
          'branch-new-cairo': 8,
          'branch-maadi': 2,
          'branch-zamalek': 4
        },
        branchPriceEgp: {
          'branch-nasr-city': 650,
          'branch-new-cairo': 650,
          'branch-maadi': 630,
          'branch-zamalek': 680
        }
      },
      {
        id: 'var-hd-blk-m',
        productId: 'prod-oversized-black-hoodie',
        size: 'M',
        colorName: 'Pitch Black',
        colorHex: '#18181b',
        sku: 'UC-HD-BLK-M',
        branchStock: {
          'branch-nasr-city': 6,
          'branch-new-cairo': 4,
          'branch-maadi': 1,
          'branch-zamalek': 3
        },
        branchPriceEgp: {
          'branch-nasr-city': 650,
          'branch-new-cairo': 650,
          'branch-maadi': 630,
          'branch-zamalek': 680
        }
      },
      {
        id: 'var-hd-blk-l',
        productId: 'prod-oversized-black-hoodie',
        size: 'L',
        colorName: 'Pitch Black',
        colorHex: '#18181b',
        sku: 'UC-HD-BLK-L',
        branchStock: {
          'branch-nasr-city': 0, // Unmet demand trigger
          'branch-new-cairo': 1,
          'branch-maadi': 0,
          'branch-zamalek': 0
        },
        branchPriceEgp: {
          'branch-nasr-city': 650,
          'branch-new-cairo': 650,
          'branch-maadi': 630,
          'branch-zamalek': 680
        }
      },
      {
        id: 'var-hd-blk-xl',
        productId: 'prod-oversized-black-hoodie',
        size: 'XL',
        colorName: 'Pitch Black',
        colorHex: '#18181b',
        sku: 'UC-HD-BLK-XL',
        branchStock: {
          'branch-nasr-city': 3,
          'branch-new-cairo': 2,
          'branch-maadi': 0,
          'branch-zamalek': 1
        },
        branchPriceEgp: {
          'branch-nasr-city': 650,
          'branch-new-cairo': 650,
          'branch-maadi': 630,
          'branch-zamalek': 680
        }
      }
    ]
  },
  {
    id: 'prod-beige-minimal-tee',
    storeId: 'store-nile-threads',
    storeName: 'Nile Threads & Co.',
    storeLogo: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=100&q=80',
    name: 'Giza 86 Compact Cotton Boxy Tee',
    category: 't-shirts',
    brand: 'Nile Threads',
    description: 'Silky smooth extra-long staple Egyptian cotton tee. Pre-shrunk, breathable, with reinforced collar ribbing that retains its structure wash after wash.',
    basePriceEgp: 380,
    rating: 4.9,
    reviewCount: 68,
    imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    garmentType: 'top',
    tags: ['Egyptian Cotton', 'Boxy', 'SummerEssential', 'Breathable'],
    viewsCount: 2180,
    tryOnCount: 480,
    variants: [
      {
        id: 'var-tee-bg-m',
        productId: 'prod-beige-minimal-tee',
        size: 'M',
        colorName: 'Desert Sand',
        colorHex: '#d2b48c',
        sku: 'NT-TEE-SAN-M',
        branchStock: {
          'branch-nt-heliopolis': 12,
          'branch-nt-new-cairo': 9
        },
        branchPriceEgp: {
          'branch-nt-heliopolis': 380,
          'branch-nt-new-cairo': 380
        }
      },
      {
        id: 'var-tee-bg-l',
        productId: 'prod-beige-minimal-tee',
        size: 'L',
        colorName: 'Desert Sand',
        colorHex: '#d2b48c',
        sku: 'NT-TEE-SAN-L',
        branchStock: {
          'branch-nt-heliopolis': 8,
          'branch-nt-new-cairo': 4
        },
        branchPriceEgp: {
          'branch-nt-heliopolis': 380,
          'branch-nt-new-cairo': 380
        }
      },
      {
        id: 'var-tee-wht-l',
        productId: 'prod-beige-minimal-tee',
        size: 'L',
        colorName: 'Off White',
        colorHex: '#f8fafc',
        sku: 'NT-TEE-WHT-L',
        branchStock: {
          'branch-nt-heliopolis': 15,
          'branch-nt-new-cairo': 11
        },
        branchPriceEgp: {
          'branch-nt-heliopolis': 380,
          'branch-nt-new-cairo': 380
        }
      }
    ]
  },
  {
    id: 'prod-cargo-parachute-pants',
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=100&q=80',
    name: 'Tactical Wide-Leg Parachute Pants',
    category: 'pants',
    brand: 'Urban Cairo',
    description: 'Lightweight ripstop nylon with adjustable ankle bungee toggles, articulated knee darts, and 6 modular deep utility cargo pockets.',
    basePriceEgp: 590,
    rating: 4.7,
    reviewCount: 29,
    imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    garmentType: 'bottom',
    tags: ['Y2K', 'Cargo', 'Techwear', 'Adjustable'],
    viewsCount: 940,
    tryOnCount: 120,
    variants: [
      {
        id: 'var-pnt-olv-m',
        productId: 'prod-cargo-parachute-pants',
        size: 'M',
        colorName: 'Army Olive',
        colorHex: '#4d5c48',
        sku: 'UC-PNT-OLV-M',
        branchStock: {
          'branch-nasr-city': 7,
          'branch-new-cairo': 5,
          'branch-maadi': 3,
          'branch-zamalek': 2
        },
        branchPriceEgp: {
          'branch-nasr-city': 590,
          'branch-new-cairo': 590,
          'branch-maadi': 590,
          'branch-zamalek': 620
        }
      },
      {
        id: 'var-pnt-blk-l',
        productId: 'prod-cargo-parachute-pants',
        size: 'L',
        colorName: 'Stealth Black',
        colorHex: '#18181b',
        sku: 'UC-PNT-BLK-L',
        branchStock: {
          'branch-nasr-city': 1,
          'branch-new-cairo': 3,
          'branch-maadi': 0,
          'branch-zamalek': 0
        },
        branchPriceEgp: {
          'branch-nasr-city': 590,
          'branch-new-cairo': 590,
          'branch-maadi': 590,
          'branch-zamalek': 620
        }
      }
    ]
  },
  {
    id: 'prod-denim-jacket-washed',
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=100&q=80',
    name: 'Vintage Stone-Washed Trucker Denim Jacket',
    category: 'jackets',
    brand: 'Urban Cairo',
    description: '14oz rigid selvedge-feel cotton denim treated with eco-stone washing for authentic vintage patina. Custom antique brass buttons.',
    basePriceEgp: 890,
    rating: 4.9,
    reviewCount: 38,
    imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    garmentType: 'outerwear',
    tags: ['Denim', 'Vintage', 'AllSeason', 'Durable'],
    viewsCount: 1650,
    tryOnCount: 420,
    variants: [
      {
        id: 'var-jkt-dnm-m',
        productId: 'prod-denim-jacket-washed',
        size: 'M',
        colorName: 'Vintage Blue',
        colorHex: '#4682b4',
        sku: 'UC-JKT-DNM-M',
        branchStock: {
          'branch-nasr-city': 4,
          'branch-new-cairo': 6,
          'branch-maadi': 2,
          'branch-zamalek': 3
        },
        branchPriceEgp: {
          'branch-nasr-city': 890,
          'branch-new-cairo': 890,
          'branch-maadi': 890,
          'branch-zamalek': 920
        }
      },
      {
        id: 'var-jkt-dnm-l',
        productId: 'prod-denim-jacket-washed',
        size: 'L',
        colorName: 'Vintage Blue',
        colorHex: '#4682b4',
        sku: 'UC-JKT-DNM-L',
        branchStock: {
          'branch-nasr-city': 2,
          'branch-new-cairo': 3,
          'branch-maadi': 1,
          'branch-zamalek': 0
        },
        branchPriceEgp: {
          'branch-nasr-city': 890,
          'branch-new-cairo': 890,
          'branch-maadi': 890,
          'branch-zamalek': 920
        }
      }
    ]
  },
  {
    id: 'prod-suede-sneakers-court',
    storeId: 'store-urban-cairo',
    storeName: 'Urban Cairo Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=100&q=80',
    name: 'Retro Court Low Leather Sneakers',
    category: 'shoes',
    brand: 'Cairo Kicks',
    description: 'Clean silhouette crafted from full-grain nappa leather and suede overlays. OrthoLite memory cushion insole with durable gum rubber tread.',
    basePriceEgp: 950,
    rating: 4.6,
    reviewCount: 51,
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    garmentType: 'footwear',
    tags: ['Footwear', 'Leather', 'LowTop', 'StreetStyle'],
    viewsCount: 1890,
    tryOnCount: 95,
    variants: [
      {
        id: 'var-snk-wht-42',
        productId: 'prod-suede-sneakers-court',
        size: 'L',
        colorName: 'Chalk White & Gum',
        colorHex: '#f1f5f9',
        sku: 'CK-SNK-WHT-42',
        branchStock: {
          'branch-nasr-city': 6,
          'branch-new-cairo': 8,
          'branch-maadi': 4,
          'branch-zamalek': 1
        },
        branchPriceEgp: {
          'branch-nasr-city': 950,
          'branch-new-cairo': 950,
          'branch-maadi': 950,
          'branch-zamalek': 980
        }
      }
    ]
  },
  {
    id: 'prod-linen-mandarin-shirt',
    storeId: 'store-nile-threads',
    storeName: 'Nile Threads & Co.',
    storeLogo: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=100&q=80',
    name: 'Breezy Pure Linen Mandarin Collar Shirt',
    category: 't-shirts',
    brand: 'Nile Threads',
    description: '100% Normandy flax linen tailored for warm Egyptian evenings. Soft garment washed with mother-of-pearl buttons and curved hem.',
    basePriceEgp: 520,
    rating: 4.8,
    reviewCount: 34,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    garmentType: 'top',
    tags: ['PureLinen', 'MandarinCollar', 'Resort', 'Summer'],
    viewsCount: 1120,
    tryOnCount: 290,
    variants: [
      {
        id: 'var-lin-wht-m',
        productId: 'prod-linen-mandarin-shirt',
        size: 'M',
        colorName: 'Crisp White',
        colorHex: '#ffffff',
        sku: 'NT-LIN-WHT-M',
        branchStock: {
          'branch-nt-heliopolis': 9,
          'branch-nt-new-cairo': 6
        },
        branchPriceEgp: {
          'branch-nt-heliopolis': 520,
          'branch-nt-new-cairo': 520
        }
      },
      {
        id: 'var-lin-olv-l',
        productId: 'prod-linen-mandarin-shirt',
        size: 'L',
        colorName: 'Sage Green',
        colorHex: '#8fbc8f',
        sku: 'NT-LIN-SGE-L',
        branchStock: {
          'branch-nt-heliopolis': 0, // High unmet demand simulated in Heliopolis!
          'branch-nt-new-cairo': 2
        },
        branchPriceEgp: {
          'branch-nt-heliopolis': 520,
          'branch-nt-new-cairo': 520
        }
      }
    ]
  }
];

export const TRY_ON_MODELS = [
  {
    id: 'model-tarek',
    name: 'Tarek (Athletic)',
    gender: 'male',
    bodyType: 'Athletic / 184 cm',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    height: '184 cm',
    standardSize: 'L'
  },
  {
    id: 'model-nour',
    name: 'Nour (Slim Fit)',
    gender: 'female',
    bodyType: 'Slim / 172 cm',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    height: '172 cm',
    standardSize: 'S'
  },
  {
    id: 'model-omar',
    name: 'Omar (Relaxed Street)',
    gender: 'male',
    bodyType: 'Medium / 178 cm',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    height: '178 cm',
    standardSize: 'M'
  },
  {
    id: 'model-layla',
    name: 'Layla (Curvy Fit)',
    gender: 'female',
    bodyType: 'Curvy / 168 cm',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    height: '168 cm',
    standardSize: 'M'
  }
];

export const INITIAL_UNMET_DEMAND = [
  {
    id: 'unmet-1',
    queryOrItem: 'Heavyweight Raw Edge Oversized Hoodie',
    category: 'hoodies',
    size: 'L',
    colorName: 'Pitch Black',
    neighborhood: 'Nasr City',
    searchImpressions: 194,
    tryOnAttempts: 46,
    unmetDemandScore: 92,
    currentStock: 0,
    estimatedLostRevenueEgp: 63700,
    aiRestockRecommendation: 'Critical shortage: 194 searches in Nasr City & Heliopolis with 0 available units. Restock minimum 35 units to capture estimated EGP 63K in weekend sales.',
    severity: 'high'
  },
  {
    id: 'unmet-2',
    queryOrItem: 'Breezy Pure Linen Mandarin Collar Shirt',
    category: 't-shirts',
    size: 'L',
    colorName: 'Sage Green',
    neighborhood: 'Heliopolis',
    searchImpressions: 118,
    tryOnAttempts: 31,
    unmetDemandScore: 84,
    currentStock: 0,
    estimatedLostRevenueEgp: 32240,
    aiRestockRecommendation: 'Rising interest detected in Heliopolis & New Cairo. Recommend transferring 10 units from central warehouse or increasing production run.',
    severity: 'high'
  },
  {
    id: 'unmet-3',
    queryOrItem: 'Tactical Wide-Leg Parachute Pants',
    category: 'pants',
    size: 'L',
    colorName: 'Stealth Black',
    neighborhood: 'Maadi',
    searchImpressions: 76,
    tryOnAttempts: 14,
    unmetDemandScore: 68,
    currentStock: 0,
    estimatedLostRevenueEgp: 18880,
    aiRestockRecommendation: 'Maadi shoppers frequently abandon cart when selecting Size L Black. Rebalance stock from 5A New Cairo branch (3 in stock).',
    severity: 'medium'
  }
];

export const INITIAL_DEMO_REQUESTS = [
  {
    id: 'demo-req-101',
    businessName: 'Cairo Threads Co.',
    contactName: 'Youssef Mansour',
    email: 'ymansour@cairothreads.eg',
    phone: '+20 101 223 3445',
    businessType: 'Multi-Branch Streetwear Brand',
    branchCount: 4,
    cities: ['Cairo', 'Giza'],
    existingPosErp: 'Shopify POS + Odoo',
    supportsDelivery: true,
    status: 'pending',
    submittedAt: 'Today, 2:15 PM',
    notes: 'Looking to enable in-store pickup reservations across Zamalek and Maadi stores to reduce dressing room queues.'
  },
  {
    id: 'demo-req-102',
    businessName: 'El-Basha Footwear & Leather',
    contactName: 'Sherif El-Basha',
    email: 'info@elbashaleather.com',
    phone: '+20 122 887 7665',
    businessType: 'Boutique Footwear Manufacturer',
    branchCount: 2,
    cities: ['Alexandria', 'Cairo'],
    existingPosErp: 'Excel CSV sheets',
    supportsDelivery: true,
    status: 'approved',
    submittedAt: 'Yesterday, 11:30 AM',
    inviteToken: 'tok_ff_basha_9921',
    notes: 'Approved by FitFind Admin. Store Owner invite dispatched.'
  }
];

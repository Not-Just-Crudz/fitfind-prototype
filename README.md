# 🛍️ FitFind — AI-Powered Local Fashion Marketplace

> **Cairo Hackathon 2026 Submission**  
> *Bridging the gap between online fashion convenience and local physical retail in Egypt.*

---

## 🌟 Executive Summary

**FitFind** connects fashion shoppers in Cairo & Giza with nearby clothing stores through one unified platform. 
Instead of walking blindly through crowded malls, customers can:
1. **Discover & Compare:** View live branch-level stock and prices in neighborhoods like **Nasr City, New Cairo, Maadi, Heliopolis, and Zamalek**.
2. **AI Virtual Try-On:** Preview how garments drape on their body type using computer vision keypoint alignment before traveling.
3. **Dual Purchase Journeys:**
   - **Reserve & Pick Up:** Instant 24-hour hold with digital QR code pass for 0-line fitting in-store.
   - **Order & Deliver:** Same-day Cairo courier with Cash on Delivery (COD) support.
4. **Retailer Ecosystem & AI Intelligence:**
   - Zero double-entry POS/ERP sync (Odoo, Shopify POS) + drag-and-drop CSV fallback.
   - **Unmet Demand Radar:** AI detects high-volume zero-stock search queries (e.g. *"194 searches for Size L Black Raw Edge Hoodie in Nasr City"*) with projected lost revenue and instant restock recommendations.
   - **Merchant Copilot:** LLM assistant grounded in live branch telemetry.

---

## 🚀 Quick Start (Run Locally)

The project is built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

```bash
# 1. Navigate to the project directory
cd "fitfind-app"

# 2. Run the development server
npm run dev
```

Open your browser at **`http://localhost:5173`**.

---

## 🧭 Live Demo Personas & Interactive Tour

FitFind features an instant top-bar **Persona Switcher** designed for hackathon judges:

### 1. 🏠 Landing Page (`Overview`)
- **Customer Hook:** "Discover local fashion, compare prices, and virtually try on products before buying or reserving them."
- **Retailer Hook:** "Bring your store online, reach nearby shoppers, manage your inventory, and grow your business."
- **Interactive Journey Selector:** Switch between Customer Experience and Retailer Platform flows.
- **AI Try-On Teaser:** Jump straight into garment draping.

### 2. 🛍️ Customer Shop (`Customer Shop`)
- **Neighborhood Selector:** Filter near Nasr City, New Cairo, Maadi, Heliopolis, or Zamalek.
- **Search & Filters:** Search for items, categories (Hoodies, T-shirts, Pants, Jackets, Shoes), size (S, M, L, XL), price slider, and distance radius.
- **Multi-Branch Comparison:** Click **"Compare Branches"** to see side-by-side branch prices, distance (km), and stock numbers.
- **AI Virtual Try-On Studio:**
  - Choose diverse body models or upload your own photo.
  - Neural drape simulation with before/after slider and 94% fit confidence score.
  - One-click purchase straight from the try-on result!
- **Reserve & Pick Up Flow (Journey A):**
  - Select branch, time window, and customer contact.
  - Generates unique reservation pass (e.g., `FF-RES-4912`) with scannable QR code.
- **Order & Deliver Flow (Journey B):**
  - Shopping bag drawer, Cairo delivery address form, dynamic fee calculation, Cash on Delivery option.
  - Live interactive Courier Tracker modal with real-time status progression.

### 3. 🏪 Retailer Dashboard (`Retailer Dashboard`)
- **Executive KPIs:** Live metrics for Products, Active Branches, Pending Reservations, Active Orders, and Stock Health.
- **Multi-Branch Inventory Manager:** Inline stock increment/decrement across branches (e.g. Nasr City vs Maadi).
- **In-Store Reservation Desk:** Store clerks can verify customer QR codes to complete pickups.
- **Delivery Orders Pipeline:** Accept, Pack, Dispatch to Courier, and Mark Delivered.
- **AI Unmet Demand Radar:** View high-demand queries with 0 stock, quantified lost revenue (EGP), and click **"Execute AI Restock (+30 Units)"** to resolve stockouts in real time!
- **AI Merchant Copilot:** Chat with an AI assistant that answers questions about store performance, dead stock, and delivery times.
- **POS / CSV Ingestion:** Live Odoo ERP webhook status + Drag-and-drop CSV catalog importer.

### 4. ⚡ Admin Console (`Admin`)
- Review incoming retailer demo applications.
- One-click approval that generates secure organization invitation tokens (`tok_ff_...`).
- Platform GMV and verified merchant directory.

---

## 🏗️ Architecture & Technology Stack

```
fitfind-app/
├── src/
│   ├── types/               # Domain interfaces (Products, Variants, Branches, Orders, Reservations, AI Insights)
│   ├── data/                # Preloaded Egyptian fashion stores (Urban Cairo, Nile Threads), Cairo branches & models
│   ├── context/             # FitFindContext: Reactive state with LocalStorage persistence & real-time telemetry
│   ├── components/
│   │   ├── Navbar.tsx       # Brand header, Persona switcher, Cart badge, Live Notifications
│   │   ├── LandingPage.tsx  # Dual-persona marketing landing page with interactive walkthroughs
│   │   ├── customer/        # Customer catalog, AI Try-on studio, Branch comparator, QR Reservation & Checkout
│   │   ├── retailer/        # Retailer operations, Multi-branch stock editor, QR verification, AI Demand Radar & Copilot
│   │   └── admin/           # Platform admin review and organization provisioning
│   └── common/              # Confetti celebratory animations and UI helpers
```

---

## 🏆 Key Innovations for Hackathon Judges

1. **Closing the Offline-Online Loop:** Solves the #1 problem of high return rates in fashion e-commerce by enabling 24h reserve-to-try-on at nearby stores.
2. **Actionable AI Beyond Chatbots:** The Unmet Demand Radar turns missed searches into concrete inventory restocking decisions.
3. **Zero Friction Retailer Onboarding:** Small independent boutiques without APIs can participate using simple CSV drops.


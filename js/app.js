// FitFind - Main Plain Vanilla JS Application Orchestrator
import { store } from './store.js';
import { renderNavbar, bindNavbarEvents } from './components/navbar.js';
import { renderLanding } from './components/landing.js';
import { renderCatalog, bindCatalogEvents } from './components/catalog.js';
import { renderProductModal, setSelectedProductVariant, bindProductModalEvents } from './components/productModal.js';
import { renderTryOnModal, handleTryOnAction, bindTryOnEvents, resetTryOnState } from './components/tryon.js';
import { renderReservationModal, bindReservationEvents, resetReservationModal } from './components/reservationModal.js';
import { renderCartDrawer, renderCheckoutModal, bindCheckoutEvents } from './components/checkoutModal.js';
import { renderTrackerModal } from './components/trackerModal.js';
import { renderRetailerDashboard, bindRetailerEvents, sendCopilotMessage, importSampleCsv } from './components/retailerDashboard.js';
import { renderAdminDashboard } from './components/adminDashboard.js';
import { renderDemoRequestModal, bindDemoRequestEvents } from './components/demoRequestModal.js';
import { renderAuthModal, renderPreferencesModal, bindAuthAndPrefsEvents } from './components/authAndPrefsModal.js';
import { showToast } from './utils.js';

const appRoot = document.getElementById('app');

function render() {
  const state = store.state;
  let mainContent = '';

  if (state.persona === 'landing') {
    mainContent = renderLanding(state);
  } else if (state.persona === 'customer') {
    mainContent = renderCatalog(state);
  } else if (state.persona === 'retailer') {
    mainContent = renderRetailerDashboard(state);
  } else if (state.persona === 'admin') {
    mainContent = renderAdminDashboard(state);
  }

  appRoot.innerHTML = `
    ${renderNavbar(state)}
    <div id="main-view">${mainContent}</div>
    ${renderProductModal(state)}
    ${renderTryOnModal(state)}
    ${renderReservationModal(state)}
    ${renderCartDrawer(state)}
    ${renderCheckoutModal(state)}
    ${renderTrackerModal(state)}
    ${renderDemoRequestModal(state)}
    ${renderAuthModal(state)}
    ${renderPreferencesModal(state)}
  `;

  bindNavbarEvents(appRoot);
  if (state.persona === 'customer') bindCatalogEvents(appRoot);
  if (state.persona === 'retailer') bindRetailerEvents(appRoot);
  if (state.selectedProductId) bindProductModalEvents(appRoot);
  if (state.tryOnProductId) bindTryOnEvents(appRoot);
  if (state.reservationContext) bindReservationEvents(appRoot);
  if (state.isCheckoutOpen) bindCheckoutEvents(appRoot);
  if (state.isDemoRequestOpen) bindDemoRequestEvents(appRoot);
  if (state.isAuthModalOpen || state.isPreferencesModalOpen) bindAuthAndPrefsEvents(appRoot);
}

appRoot.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  switch (action) {
    // Persona & Navigation
    case 'set-persona':
      store.setState({ persona: target.dataset.persona, isNotificationsOpen: false });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;

    case 'open-unmet-demand':
      store.setState({ persona: 'retailer', retailerTab: 'unmet_demand' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;

    // Notifications
    case 'toggle-notifications':
      store.setState({ isNotificationsOpen: !store.state.isNotificationsOpen });
      break;

    case 'read-notification':
      store.markNotificationRead(target.dataset.id);
      break;

    case 'clear-notifications':
      store.clearAllNotifications();
      break;

    // Catalog Filters, Visual Search & Compare
    case 'filter-category':
      store.setState({ catalogCategory: target.dataset.category, visualSearchActive: false });
      break;

    case 'filter-size':
      store.setState({ catalogSizeFilter: target.dataset.size });
      break;

    case 'reset-catalog-filters':
      store.setState({
        catalogCategory: 'all',
        catalogSearch: '',
        catalogSizeFilter: 'all',
        catalogMaxPrice: 1500,
        visualSearchActive: false
      });
      break;

    case 'toggle-compare':
      store.toggleCompareProduct(target.dataset.productId);
      break;

    case 'open-compare-modal':
      store.setState({ isCompareModalOpen: true });
      break;

    case 'close-compare-modal':
      store.setState({ isCompareModalOpen: false });
      break;

    case 'clear-compare':
      store.setState({ compareProductIds: [], isCompareModalOpen: false });
      break;

    case 'open-visual-search':
      store.setState({ isVisualSearchOpen: true });
      break;

    case 'close-visual-search':
      store.setState({ isVisualSearchOpen: false });
      break;

    case 'run-sample-visual-search':
      store.setState({ isVisualSearchOpen: false, visualSearchActive: true });
      showToast('AI Visual Match Found', 'Matched 4 visually similar streetwear items in Cairo stores.', 'success');
      break;

    case 'clear-visual-search':
      store.setState({ visualSearchActive: false });
      break;

    // Product Modal
    case 'open-product':
      store.recordProductView(target.dataset.productId);
      store.setState({
        selectedProductId: target.dataset.productId,
        tryOnProductId: null,
        isCompareModalOpen: false
      });
      break;

    case 'close-product-modal':
      store.setState({ selectedProductId: null });
      break;

    case 'select-product-variant':
      setSelectedProductVariant(target.dataset.variantId);
      store.notify();
      break;

    // AI Virtual Try-On
    case 'open-tryon': {
      const prodId = target.dataset.productId || store.state.products[0]?.id;
      const prod = store.getProductById(prodId);
      resetTryOnState(prod);
      store.setState({
        tryOnProductId: prodId,
        selectedProductId: null
      });
      break;
    }

    case 'close-tryon':
      store.setState({ tryOnProductId: null });
      break;

    case 'tryon-select-model':
    case 'tryon-select-size':
    case 'tryon-generate':
      handleTryOnAction(action, target.dataset);
      break;

    // Journey A: Reservation
    case 'start-reservation':
      resetReservationModal();
      store.setState({
        selectedProductId: null,
        reservationContext: {
          productId: target.dataset.productId,
          variantId: target.dataset.variantId,
          branchId: target.dataset.branchId
        }
      });
      break;

    case 'close-reservation-modal':
      resetReservationModal();
      store.setState({ reservationContext: null });
      break;

    // Journey B: Cart & Checkout
    case 'toggle-cart':
      store.setState({ isCartOpen: !store.state.isCartOpen });
      break;

    case 'close-cart':
      store.setState({ isCartOpen: false });
      break;

    case 'add-to-cart-branch': {
      const product = store.getProductById(target.dataset.productId);
      if (!product) break;
      const variant = product.variants.find(v => v.id === target.dataset.variantId) || product.variants[0];
      const info = store.getBranchById(target.dataset.branchId);
      const priceEgp = variant.branchPriceEgp[target.dataset.branchId] ?? product.basePriceEgp;
      store.addToCart({
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        variantId: variant.id,
        size: variant.size,
        colorName: variant.colorName,
        priceEgp,
        quantity: 1,
        branchId: target.dataset.branchId,
        branchName: info ? info.branch.name : 'Store Branch'
      });
      store.setState({ selectedProductId: null, isCartOpen: true });
      break;
    }

    case 'remove-cart-item':
      store.removeFromCart(target.dataset.variantId, target.dataset.branchId);
      break;

    case 'open-checkout':
      store.setState({ isCartOpen: false, isCheckoutOpen: true });
      break;

    case 'close-checkout':
      store.setState({ isCheckoutOpen: false });
      break;

    // Tracker
    case 'open-tracker':
      resetReservationModal();
      store.setState({
        reservationContext: null,
        activeTracker: { type: 'reservation', id: 'all' }
      });
      break;

    case 'close-tracker':
      store.setState({ activeTracker: null });
      break;

    // Retailer Dashboard Actions
    case 'set-retailer-tab':
      store.setState({ retailerTab: target.dataset.tab });
      break;

    case 'adjust-stock':
      store.updateProductStock(
        target.dataset.productId,
        target.dataset.variantId,
        target.dataset.branchId,
        Number(target.dataset.delta),
        false
      );
      break;

    case 'update-res-status':
      store.updateReservationStatus(target.dataset.id, target.dataset.status);
      break;

    case 'open-record-sale':
      store.setState({ recordingSaleForReservationId: target.dataset.id });
      break;

    case 'close-record-sale':
      store.setState({ recordingSaleForReservationId: null });
      break;

    case 'update-order-status':
      store.updateOrderStatus(target.dataset.id, target.dataset.status);
      break;

    case 'apply-restock':
      store.applyRestockSuggestion(target.dataset.unmetId);
      break;

    case 'copilot-prompt':
      sendCopilotMessage(target.dataset.prompt);
      break;

    case 'sync-pos':
      store.syncPosErp();
      break;

    case 'import-sample-csv':
      importSampleCsv();
      break;

    case 'toggle-store-sub':
      store.toggleSubscriptionTier(target.dataset.storeId);
      break;

    // Admin Dashboard Actions
    case 'set-admin-tab':
      store.setState({ adminTab: target.dataset.tab });
      break;

    case 'open-demo-request':
      store.setState({ isDemoRequestOpen: true });
      break;

    case 'close-demo-request':
      store.setState({ isDemoRequestOpen: false });
      break;

    case 'approve-demo':
      store.approveDemoRequest(target.dataset.id);
      break;

    case 'reject-demo':
      store.rejectDemoRequest(target.dataset.id);
      break;

    case 'settle-commission':
      store.settleCommission(target.dataset.id);
      break;

    case 'reverse-commission':
      store.reverseCommission(target.dataset.id);
      break;

    case 'resolve-dispute':
      store.resolveDispute(target.dataset.id);
      break;

    case 'reset-demo-data':
      store.resetDemoData();
      break;

    // Customer Sign-Up & First-Time Preferences
    case 'open-auth-modal':
      store.setState({ isAuthModalOpen: true });
      break;

    case 'close-auth-modal':
      store.setState({ isAuthModalOpen: false });
      break;

    case 'open-preferences-modal':
      store.setState({ isPreferencesModalOpen: true });
      break;

    case 'close-preferences-modal':
      store.setState({ isPreferencesModalOpen: false });
      break;

    case 'sign-out-customer':
      store.signOutCustomer();
      break;
  }
});

store.subscribe(render);
render();

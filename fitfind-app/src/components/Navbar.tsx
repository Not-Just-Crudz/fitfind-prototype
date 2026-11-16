import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Store as StoreIcon, 
  ShieldCheck, 
  Bell, 
  MapPin, 
  CalendarCheck, 
  Truck, 
  ChevronDown,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useFitFind } from '../context/FitFindContext';

export const Navbar: React.FC = () => {
  const { 
    persona, 
    setPersona, 
    customerNeighborhood, 
    setCustomerNeighborhood, 
    cart, 
    setIsCartOpen,
    notifications,
    isNotificationsOpen,
    setIsNotificationsOpen,
    reservations,
    orders,
    setActiveTracker,
    markNotificationRead,
    demoRequests
  } = useFitFind();

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const pendingRequestsCount = demoRequests.filter(d => d.status === 'pending').length;
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const activeReservationsCount = reservations.filter(r => r.status === 'confirmed' || r.status === 'ready_for_pickup').length;
  const activeOrdersCount = orders.filter(o => o.status === 'pending' || o.status === 'confirmed' || o.status === 'preparing' || o.status === 'out_for_delivery').length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setPersona('landing')} 
            className="flex items-center gap-2.5 cursor-pointer group select-none flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  FitFind
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                  Local AI
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
                Discover • Try-On • Pickup or Deliver
              </p>
            </div>
          </div>

          {/* Central Persona Mode Switcher */}
          <nav className="flex items-center p-1 bg-slate-100/90 border border-slate-200/80 rounded-xl max-w-full overflow-x-auto text-xs font-semibold">
            <button
              onClick={() => setPersona('landing')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                persona === 'landing' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setPersona('customer')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                persona === 'customer' 
                  ? 'bg-white text-indigo-700 shadow-xs font-bold' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-indigo-600" />
              <span>Customer Shop</span>
            </button>

            <button
              onClick={() => setPersona('retailer')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                persona === 'retailer' 
                  ? 'bg-white text-indigo-700 shadow-xs font-bold' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <StoreIcon className="w-3.5 h-3.5 text-indigo-600" />
              <span>Retailer Dashboard</span>
              {(activeReservationsCount + activeOrdersCount > 0) && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setPersona('admin')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                persona === 'admin' 
                  ? 'bg-white text-slate-900 shadow-xs font-bold' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-slate-700" />
              <span>Admin</span>
              {pendingRequestsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold border border-rose-200">
                  {pendingRequestsCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            
            {/* Customer Location Selector */}
            {persona === 'customer' && (
              <div className="relative hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                <span className="text-slate-400">Near:</span>
                <select
                  value={customerNeighborhood}
                  onChange={(e) => setCustomerNeighborhood(e.target.value)}
                  className="bg-transparent text-slate-900 font-semibold focus:outline-none cursor-pointer pr-1"
                >
                  <option value="Nasr City">Nasr City, Cairo</option>
                  <option value="New Cairo">New Cairo (Tagamoa)</option>
                  <option value="Maadi">Maadi Degla, Cairo</option>
                  <option value="Heliopolis">Heliopolis (Korba)</option>
                  <option value="Zamalek">Zamalek, Cairo</option>
                </select>
                <ChevronDown className="w-3 h-3 text-slate-400 pointer-events-none" />
              </div>
            )}

            {/* Quick Active Activity Tracking Pill (Customer) */}
            {persona === 'customer' && (activeReservationsCount > 0 || activeOrdersCount > 0) && (
              <div className="hidden lg:flex items-center gap-2">
                {activeReservationsCount > 0 && (
                  <button
                    onClick={() => {
                      const latest = reservations[0];
                      if (latest) setActiveTracker({ type: 'reservation', id: latest.id });
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Pickup Ready</span>
                  </button>
                )}
                {activeOrdersCount > 0 && (
                  <button
                    onClick={() => {
                      const latest = orders[0];
                      if (latest) setActiveTracker({ type: 'order', id: latest.id });
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-semibold hover:bg-indigo-100 transition-colors cursor-pointer"
                  >
                    <Truck className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Live Courier</span>
                  </button>
                )}
              </div>
            )}

            {/* Cart Button */}
            {persona === 'customer' && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
                title="View Bag"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center border-2 border-white shadow-xs">
                    {cartItemCount}
                  </span>
                )}
              </button>
            )}

            {/* Notification Center */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Panel (White Minimalist) */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-slate-700" />
                      <span className="font-bold text-xs text-slate-900">Live Platform Alerts</span>
                    </div>
                    <span className="text-[11px] text-slate-500">{notifications.length} events</span>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div 
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-3.5 hover:bg-slate-50 transition-colors cursor-pointer text-xs ${
                            !notif.read ? 'bg-indigo-50/40' : ''
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {notif.type === 'alert' ? (
                              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                            ) : (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-bold text-slate-900">{notif.title}</p>
                                <span className="text-[10px] text-slate-400 font-medium">{notif.timestamp}</span>
                              </div>
                              <p className="text-slate-600 mt-0.5 leading-relaxed">{notif.message}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};

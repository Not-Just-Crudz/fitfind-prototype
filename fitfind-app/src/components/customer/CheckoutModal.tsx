import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Truck, 
  Banknote, 
  CreditCard, 
  CheckCircle2, 
  Trash2, 
  ChevronRight, 
  Building
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';
import { Order } from '../../types';

interface CheckoutModalProps {
  onClose: () => void;
  onViewTracker: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose, onViewTracker }) => {
  const { 
    cart, 
    removeFromCart, 
    createOrder, 
    customerNeighborhood 
  } = useFitFind();

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('Salma El-Kadi');
  const [customerPhone, setCustomerPhone] = useState('+20 112 998 7766');
  const [district, setDistrict] = useState(customerNeighborhood || 'Nasr City');
  const [street, setStreet] = useState('Makram Ebeid St.');
  const [building, setBuilding] = useState('Tower 4');
  const [apartment, setApartment] = useState('Apt 602');
  const [notes, setNotes] = useState('Please call when arriving at gate');
  const [paymentMethod, setPaymentMethod] = useState<'cash_on_delivery' | 'card_on_delivery' | 'online_card'>('cash_on_delivery');

  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + (item.priceEgp * item.quantity), 0);
  const deliveryFee = 35;
  const total = subtotal + (cart.length > 0 ? deliveryFee : 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const order = createOrder({
      customerName,
      customerPhone,
      deliveryAddress: {
        district,
        street,
        building,
        apartment,
        notes
      },
      paymentMethod
    });

    if (order) {
      triggerConfetti();
      setCreatedOrder(order);
      setStep('success');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {step === 'cart' ? 'Shopping Bag' : step === 'checkout' ? 'Doorstep Delivery Checkout' : 'Order Placed!'}
              </h2>
              <p className="text-xs text-slate-500">
                FitFind Same-Day Local Delivery Express
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          
          {/* STEP 1: CART REVIEW */}
          {step === 'cart' && (
            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                  <p className="text-sm font-bold text-slate-800">Your bag is empty</p>
                  <p className="text-xs text-slate-500 mt-1">Browse nearby fashion products to add items.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2.5">
                    {cart.map(item => (
                      <div 
                        key={item.variantId + item.branchId}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 shadow-2xs"
                      >
                        <img 
                          src={item.productImage} 
                          alt={item.productName} 
                          className="w-14 h-14 rounded-xl object-cover bg-white border border-slate-200 flex-shrink-0" 
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-slate-900 text-xs truncate">{item.productName}</h4>
                          <p className="text-[11px] text-slate-500">
                            Size: <strong className="text-slate-800">{item.size}</strong> • {item.colorName}
                          </p>
                          <p className="text-[10px] text-indigo-600 font-semibold flex items-center gap-1 mt-0.5">
                            <Building className="w-3 h-3" />
                            {item.branchName}
                          </p>
                        </div>

                        <div className="text-right flex items-center gap-3">
                          <div>
                            <span className="font-black text-slate-950 text-xs block">
                              {item.priceEgp * item.quantity} EGP
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">Qty: {item.quantity}</span>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.variantId)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-2 shadow-2xs">
                    <div className="flex justify-between text-slate-500">
                      <span>Subtotal:</span>
                      <span className="font-bold text-slate-900">{subtotal} EGP</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Cairo Local Delivery:</span>
                      <span className="font-bold text-indigo-600">{deliveryFee} EGP</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-black text-slate-950">
                      <span>Total:</span>
                      <span>{total} EGP</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <span>Proceed to Delivery Address</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          )}

          {/* STEP 2: CHECKOUT FORM */}
          {step === 'checkout' && (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              
              <div className="space-y-2 text-xs">
                <label className="block font-bold text-slate-700 uppercase tracking-wider">
                  Contact Information
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Recipient Name"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Mobile (+20)"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <label className="block font-bold text-slate-700 uppercase tracking-wider">
                  Cairo Delivery Address
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="District (e.g. Nasr City)"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Street Name"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={building}
                    onChange={(e) => setBuilding(e.target.value)}
                    placeholder="Building / Tower"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                  <input
                    type="text"
                    required
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Apartment / Floor"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery instructions (optional)"
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                />
              </div>

              <div className="space-y-2 text-xs">
                <label className="block font-bold text-slate-700 uppercase tracking-wider">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() => setPaymentMethod('cash_on_delivery')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                      paymentMethod === 'cash_on_delivery'
                        ? 'bg-indigo-50/60 border-indigo-600 text-slate-900 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="font-bold block">Cash on Delivery</span>
                      <span className="text-[10px] text-slate-500">Pay when delivered</span>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('online_card')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                      paymentMethod === 'online_card'
                        ? 'bg-indigo-50/60 border-indigo-600 text-slate-900 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-purple-600" />
                    <div>
                      <span className="font-bold block">Credit / Debit Card</span>
                      <span className="text-[10px] text-slate-500">Online payment</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Breakdown */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Product Subtotal:</span>
                  <span className="text-slate-900 font-bold">{subtotal} EGP</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Cairo Courier Fee:</span>
                  <span className="text-indigo-600 font-bold">{deliveryFee} EGP</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-black text-sm text-slate-950">
                  <span>Total Amount Due:</span>
                  <span>{total} EGP</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Truck className="w-4 h-4" />
                  <span>Place Delivery Order ({total} EGP)</span>
                </button>
              </div>

            </form>
          )}

          {/* STEP 3: ORDER SUCCESS */}
          {step === 'success' && createdOrder && (
            <div className="text-center py-6 space-y-5 animate-in fade-in duration-200">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Order Successfully Dispatched
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-2">
                  Order #{createdOrder.orderNumber}
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  The retailer has been notified and is preparing your order.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-500">Destination:</span>
                  <span className="text-right text-slate-900 font-semibold">
                    {createdOrder.deliveryAddress.district}, {createdOrder.deliveryAddress.street}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payable (COD):</span>
                  <span className="font-bold text-slate-950">{createdOrder.totalEgp} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">ETA:</span>
                  <span className="text-indigo-600 font-bold">{createdOrder.estimatedDeliveryTime}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onViewTracker(createdOrder.id);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Truck className="w-4 h-4" />
                  <span>Open Live Courier Tracker</span>
                </button>
                <button
                  onClick={onClose}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

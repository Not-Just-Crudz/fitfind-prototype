import React, { useState } from 'react';
import { 
  Truck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MapPin, 
  Phone, 
  PackageCheck, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { OrderStatus } from '../../types';
import { triggerConfetti } from '../../common/confetti';

export const OrderManager: React.FC = () => {
  const { orders, updateOrderStatus } = useFitFind();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredOrders = orders.filter(o => {
    if (filterStatus !== 'all' && o.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* Top Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
        {['all', 'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap cursor-pointer ${
              filterStatus === st 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            {st === 'all' ? 'All Orders' : st.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="p-10 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-xs shadow-sm">
            No delivery orders found for this view.
          </div>
        ) : (
          filteredOrders.map(order => (
            <div
              key={order.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all shadow-sm hover:shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              {/* Order Info */}
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-indigo-600 text-sm">
                    {order.orderNumber}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    order.status === 'delivered'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : order.status === 'out_for_delivery'
                      ? 'bg-purple-50 text-purple-700 border border-purple-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {order.status.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{order.createdAt}</span>
                </div>

                {/* Items in order */}
                <div className="flex items-center gap-3 flex-wrap">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <img src={item.productImage} alt="" className="w-9 h-9 rounded-lg object-cover bg-white border border-slate-200" />
                      <div>
                        <span className="font-bold text-slate-900 block">{item.productName}</span>
                        <span className="text-[11px] text-slate-500">Size: {item.size} • Qty: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Delivery meta */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Recipient</span>
                    <strong className="text-slate-900 font-semibold">{order.customerName}</strong>
                    <span className="text-slate-500 block">{order.customerPhone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Address</span>
                    <span className="text-slate-900 font-medium">{order.deliveryAddress.district}, {order.deliveryAddress.street}</span>
                    <span className="text-slate-500 block text-[11px]">{order.deliveryAddress.building}, {order.deliveryAddress.apartment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Payment (COD)</span>
                    <span className="text-emerald-700 font-bold">{order.totalEgp} EGP</span>
                    <span className="text-slate-500 block text-[11px] capitalize">({order.paymentMethod.replace(/_/g, ' ')})</span>
                  </div>
                </div>
              </div>

              {/* Action Pipeline Buttons */}
              <div className="flex flex-col gap-2 min-w-[200px] border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 text-xs">
                {order.status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'confirmed', 'Accepted by store manager')}
                      className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors cursor-pointer shadow-sm"
                    >
                      Accept & Confirm
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'cancelled', 'Rejected due to inventory discrepancy')}
                      className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-semibold transition-colors cursor-pointer"
                    >
                      Reject Order
                    </button>
                  </>
                )}

                {order.status === 'confirmed' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'preparing', 'Packed & labeled in dispatch zone')}
                    className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors cursor-pointer shadow-sm"
                  >
                    Start Packing
                  </button>
                )}

                {order.status === 'preparing' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'out_for_delivery', 'Handed over to FitFind Courier Captain')}
                    className="py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition-colors cursor-pointer shadow-md shadow-purple-600/20 flex items-center justify-center gap-2"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Dispatch Courier</span>
                  </button>
                )}

                {order.status === 'out_for_delivery' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(order.id, 'delivered', 'Customer received and confirmed COD');
                      triggerConfetti();
                    }}
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors cursor-pointer shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark Delivered</span>
                  </button>
                )}

                {order.status === 'delivered' && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-center font-bold">
                    ✓ Completed & Settled
                  </div>
                )}
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

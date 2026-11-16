import React from 'react';
import { 
  X, 
  Truck, 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  UserCheck
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { OrderStatus, ReservationStatus } from '../../types';

interface OrderTrackerModalProps {
  trackerData: { type: 'reservation' | 'order'; id: string };
  onClose: () => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ trackerData, onClose }) => {
  const { 
    reservations, 
    orders, 
    updateOrderStatus, 
    updateReservationStatus 
  } = useFitFind();

  const isReservation = trackerData.type === 'reservation';
  const reservation = isReservation ? reservations.find(r => r.id === trackerData.id) : null;
  const order = !isReservation ? orders.find(o => o.id === trackerData.id) : null;

  if (!reservation && !order) {
    return null;
  }

  const ORDER_STAGES: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'pending', label: 'Order Placed', desc: 'Received by FitFind platform' },
    { status: 'confirmed', label: 'Store Confirmed', desc: 'Branch verified item availability' },
    { status: 'preparing', label: 'Packing Garment', desc: 'Folded & bagged with branch tag' },
    { status: 'out_for_delivery', label: 'Out for Delivery', desc: 'Courier on transit to your address' },
    { status: 'delivered', label: 'Delivered', desc: 'Handed over & payment collected' }
  ];

  const RES_STAGES: { status: ReservationStatus; label: string; desc: string }[] = [
    { status: 'pending', label: 'Hold Requested', desc: 'Checking dressing room inventory' },
    { status: 'confirmed', label: 'Hold Confirmed', desc: 'Placed in fitting reserve rack' },
    { status: 'ready_for_pickup', label: 'Ready for Try-On', desc: 'Waiting for customer at store' },
    { status: 'collected', label: 'Picked Up', desc: 'Customer visited & checked out' }
  ];

  const getOrderStageIndex = (status: OrderStatus) => {
    return ORDER_STAGES.findIndex(s => s.status === status);
  };

  const getResStageIndex = (status: ReservationStatus) => {
    return RES_STAGES.findIndex(s => s.status === status);
  };

  const currentOrderIdx = order ? getOrderStageIndex(order.status) : 0;
  const currentResIdx = reservation ? getResStageIndex(reservation.status) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isReservation ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
            }`}>
              {isReservation ? <CalendarCheck className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {isReservation ? `Reservation #${reservation?.code}` : `Courier Tracker #${order?.orderNumber}`}
              </h2>
              <p className="text-xs text-slate-500">
                Real-time local fulfillment telemetry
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

        {/* Tracker Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Top Status Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Current Status
              </span>
              <h3 className="text-lg font-black text-slate-950 capitalize mt-0.5">
                {isReservation ? reservation?.status.replace(/_/g, ' ') : order?.status.replace(/_/g, ' ')}
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {isReservation 
                    ? `Pickup window: ${reservation?.pickupDate} (${reservation?.pickupTimeSlot})`
                    : `Estimated Arrival: ${order?.estimatedDeliveryTime}`}
                </span>
              </p>
            </div>

            {/* Demo Progression Buttons */}
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] flex flex-col gap-1.5 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase">⚡ Demo Stepper</span>
              <div className="flex gap-1.5">
                {isReservation && reservation && (
                  <>
                    <button
                      onClick={() => updateReservationStatus(reservation.id, 'ready_for_pickup')}
                      className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 font-semibold cursor-pointer"
                    >
                      → Ready
                    </button>
                    <button
                      onClick={() => updateReservationStatus(reservation.id, 'collected')}
                      className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 font-semibold cursor-pointer"
                    >
                      → Collected
                    </button>
                  </>
                )}
                {!isReservation && order && (
                  <>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                      className="px-2 py-1 rounded-md bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 font-semibold cursor-pointer"
                    >
                      → Out for Delivery
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivered')}
                      className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 font-semibold cursor-pointer"
                    >
                      → Delivered
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Timeline Visualizer */}
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {isReservation ? (
              RES_STAGES.map((stage, idx) => {
                const isPassed = idx <= currentResIdx;
                const isCurrent = idx === currentResIdx;
                return (
                  <div key={stage.status} className="relative flex items-start gap-4">
                    <div className={`absolute -left-6 mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isCurrent 
                        ? 'bg-slate-900 border-white text-white scale-110 shadow-sm' 
                        : isPassed 
                        ? 'bg-emerald-600 border-white text-white' 
                        : 'bg-white border-slate-300 text-slate-300'
                    }`}>
                      {isPassed ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isCurrent ? 'text-slate-950 font-black' : isPassed ? 'text-slate-800' : 'text-slate-400'}`}>
                        {stage.label}
                      </h4>
                      <p className="text-xs text-slate-500">{stage.desc}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              ORDER_STAGES.map((stage, idx) => {
                const isPassed = idx <= currentOrderIdx;
                const isCurrent = idx === currentOrderIdx;
                return (
                  <div key={stage.status} className="relative flex items-start gap-4">
                    <div className={`absolute -left-6 mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isCurrent 
                        ? 'bg-slate-900 border-white text-white scale-110 shadow-sm' 
                        : isPassed 
                        ? 'bg-emerald-600 border-white text-white' 
                        : 'bg-white border-slate-300 text-slate-300'
                    }`}>
                      {isPassed ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isCurrent ? 'text-slate-950 font-black' : isPassed ? 'text-slate-800' : 'text-slate-400'}`}>
                        {stage.label}
                      </h4>
                      <p className="text-xs text-slate-500">{stage.desc}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Details Section */}
          {isReservation && reservation && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Pickup Branch Location</span>
              </h4>
              <p className="text-slate-700 font-medium">{reservation.branchName} — {reservation.branchAddress}</p>
              <div className="flex items-center gap-4 text-slate-500 pt-1">
                <span className="flex items-center gap-1 text-emerald-700 font-bold">
                  <Phone className="w-3.5 h-3.5" />
                  Store Contact: +20 102 345 6789
                </span>
                <span>•</span>
                <span>Hold expires: {reservation.expiresAt}</span>
              </div>
            </div>
          )}

          {!isReservation && order && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-indigo-600" />
                <span>Courier Driver Assigned</span>
              </h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-bold">{order.courierName}</p>
                  <p className="text-slate-500">{order.courierPhone}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-400 font-bold uppercase block">Route</span>
                  <span className="text-emerald-700 font-bold">1.4 km from destination</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

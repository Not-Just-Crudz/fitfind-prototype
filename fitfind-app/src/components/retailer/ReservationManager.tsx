import React, { useState } from 'react';
import { 
  CalendarCheck, 
  CheckCircle2, 
  Clock, 
  QrCode, 
  Phone, 
  MapPin, 
  Search,
  Check,
  Building
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

export const ReservationManager: React.FC = () => {
  const { reservations, updateReservationStatus, stores } = useFitFind();
  const branches = stores[0].branches;

  const [filterBranchId, setFilterBranchId] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [qrInput, setQrInput] = useState<string>('');
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);

  const filteredReservations = reservations.filter(r => {
    if (filterBranchId !== 'all' && r.branchId !== filterBranchId) return false;
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    return true;
  });

  const handleVerifyQr = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = qrInput.trim().toUpperCase();
    const match = reservations.find(r => r.code.toUpperCase() === clean);
    if (match) {
      updateReservationStatus(match.id, 'collected');
      triggerConfetti();
      setVerificationFeedback(`✓ Successfully verified pass for ${match.customerName}! Reservation marked as Collected.`);
      setQrInput('');
    } else {
      setVerificationFeedback('✗ No matching reservation pass found for this code.');
    }
    setTimeout(() => setVerificationFeedback(null), 4000);
  };

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* Clerk QR Scanner Simulation Bar */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border border-emerald-200/90 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">In-Store Collection & Fitting Room Desk</h4>
            <p className="text-xs text-slate-500">Scan customer QR pass or enter code to verify & complete handoff</p>
          </div>
        </div>

        <form onSubmit={handleVerifyQr} className="flex items-center gap-2">
          <input
            type="text"
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            placeholder="e.g. FF-RES-4912"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 uppercase font-mono shadow-sm"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-md shadow-emerald-600/20 whitespace-nowrap"
          >
            Verify & Hand Over
          </button>
        </form>
      </div>

      {verificationFeedback && (
        <div className={`p-3.5 rounded-xl text-xs font-bold animate-in fade-in ${
          verificationFeedback.startsWith('✓') ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-rose-50 text-rose-800 border border-rose-300'
        }`}>
          {verificationFeedback}
        </div>
      )}

      {/* Filter Chips Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {['all', 'confirmed', 'ready_for_pickup', 'collected', 'rejected'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filterStatus === st 
                  ? 'bg-indigo-600 text-white shadow-sm' 
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              {st === 'all' ? 'All Statuses' : st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
          <Building className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={filterBranchId}
            onChange={(e) => setFilterBranchId(e.target.value)}
            className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer"
          >
            <option value="all">All Branches</option>
            {branches.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reservation Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReservations.length === 0 ? (
          <div className="col-span-2 p-10 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-xs shadow-sm">
            No reservations found matching current filters.
          </div>
        ) : (
          filteredReservations.map(res => {
            return (
              <div
                key={res.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between shadow-sm hover:shadow"
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="font-mono font-bold text-indigo-600 text-xs block">
                        {res.code}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-0.5">{res.productName}</h4>
                      <p className="text-xs text-slate-500">
                        Size: <strong className="text-slate-800">{res.size}</strong> • {res.colorName}
                      </p>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      res.status === 'collected'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : res.status === 'ready_for_pickup'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-purple-50 text-purple-700 border border-purple-200'
                    }`}>
                      {res.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  {/* Customer & Branch Meta */}
                  <div className="py-3 text-xs space-y-1.5 text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Customer:</span>
                      <strong className="text-slate-900">{res.customerName}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Phone:</span>
                      <span className="font-mono">{res.customerPhone}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Pickup Branch:</span>
                      <span className="text-indigo-600 font-semibold">{res.branchName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Reserved Slot:</span>
                      <span className="text-emerald-700 font-semibold">{res.pickupDate} ({res.pickupTimeSlot})</span>
                    </div>
                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-100">
                      <span className="text-slate-400">Amount Due on Pickup:</span>
                      <strong className="text-slate-900 text-sm">{res.priceEgp} EGP</strong>
                    </div>
                  </div>
                </div>

                {/* Operations Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  {res.status === 'confirmed' && (
                    <button
                      onClick={() => updateReservationStatus(res.id, 'ready_for_pickup')}
                      className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors cursor-pointer shadow-sm"
                    >
                      Mark Item Prepared on Rack
                    </button>
                  )}
                  {res.status === 'ready_for_pickup' && (
                    <button
                      onClick={() => {
                        updateReservationStatus(res.id, 'collected');
                        triggerConfetti();
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors cursor-pointer shadow-sm"
                    >
                      Customer Picked Up & Paid
                    </button>
                  )}
                  {res.status === 'collected' && (
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Completed & inventory updated
                    </span>
                  )}

                  {res.status !== 'collected' && res.status !== 'rejected' && (
                    <button
                      onClick={() => updateReservationStatus(res.id, 'rejected')}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

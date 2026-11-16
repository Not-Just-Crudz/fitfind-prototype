import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

export const AdminDashboard: React.FC = () => {
  const { demoRequests, approveDemoRequest, rejectDemoRequest, stores, products } = useFitFind();

  const pendingRequests = demoRequests.filter(d => d.status === 'pending');
  const processedRequests = demoRequests.filter(d => d.status !== 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-900">
      
      {/* Admin Header */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-950">FitFind Platform Administration</h1>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                Internal Ops
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Review retailer demo applications, provision store organizations, and issue Store Owner credentials.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Pending Reviews</span>
            <span className="text-lg font-black text-rose-600">{pendingRequests.length} Requests</span>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block mb-1 font-medium">Active Retailers</span>
          <span className="text-2xl font-black text-slate-950">{stores.length}</span>
          <span className="text-[11px] text-emerald-700 font-bold block mt-1">100% Verified</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block mb-1 font-medium">Cairo Branches Onboarded</span>
          <span className="text-2xl font-black text-slate-950">
            {stores.reduce((sum, s) => sum + s.branches.length, 0)}
          </span>
          <span className="text-[11px] text-indigo-700 font-bold block mt-1">Across 5 Cairo Districts</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block mb-1 font-medium">Live Catalog SKUs</span>
          <span className="text-2xl font-black text-slate-950">
            {products.reduce((sum, p) => sum + p.variants.length, 0)}
          </span>
          <span className="text-[11px] text-slate-600 font-bold block mt-1">Synced via POS Webhooks</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block mb-1 font-medium">Pending Inquiries</span>
          <span className="text-2xl font-black text-rose-600">{pendingRequests.length}</span>
          <span className="text-[11px] text-slate-400 block mt-1">Action required below</span>
        </div>
      </div>

      {/* Pending Retailer Demo Applications */}
      <div className="mb-10 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Pending Retailer Applications</span>
            {pendingRequests.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
                {pendingRequests.length}
              </span>
            )}
          </h2>
          <span className="text-xs text-slate-400 font-medium">Step 1 of Onboarding Flow</span>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="p-10 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-xs shadow-2xs">
            No pending demo applications. All retailer requests have been processed!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {pendingRequests.map(req => (
              <div 
                key={req.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1 text-xs">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-slate-900">{req.businessName}</h3>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold border border-slate-200">
                      {req.businessType}
                    </span>
                    <span className="text-slate-400 font-mono">• {req.submittedAt}</span>
                  </div>

                  <p className="text-slate-600">
                    Contact: <strong className="text-slate-900">{req.contactName}</strong> ({req.email} • {req.phone})
                  </p>

                  <div className="flex items-center gap-4 text-slate-500 flex-wrap">
                    <span>Branches: <strong className="text-slate-800">{req.branchCount}</strong></span>
                    <span>•</span>
                    <span>POS / ERP: <strong className="text-indigo-600">{req.existingPosErp}</strong></span>
                    <span>•</span>
                    <span>Delivery Support: <strong className="text-emerald-700">{req.supportsDelivery ? 'Yes' : 'No'}</strong></span>
                  </div>

                  {req.notes && (
                    <p className="text-[11px] text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                      "{req.notes}"
                    </p>
                  )}
                </div>

                {/* Approval Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => {
                      approveDemoRequest(req.id);
                      triggerConfetti();
                    }}
                    className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Approve & Issue Org Invite</span>
                  </button>

                  <button
                    onClick={() => rejectDemoRequest(req.id)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approved Organizations */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Approved & Active Organizations
        </h2>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Store Organization</th>
                <th className="py-3.5 px-4">Owner / Contact</th>
                <th className="py-3.5 px-4">Branches</th>
                <th className="py-3.5 px-4">POS Integration</th>
                <th className="py-3.5 px-4">Activation Token</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stores.map(store => (
                <tr key={store.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {store.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {store.ownerEmail}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {store.branches.length} Cairo Locations
                  </td>
                  <td className="py-3.5 px-4 text-indigo-600 font-bold">
                    {store.inventoryIntegration.systemName}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                    tok_active_verified
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase">
                      Live
                    </span>
                  </td>
                </tr>
              ))}
              {processedRequests.map(req => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {req.businessName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {req.email}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {req.branchCount} Branches
                  </td>
                  <td className="py-3.5 px-4 text-indigo-600 font-bold">
                    {req.existingPosErp}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-indigo-600 font-bold">
                    {req.inviteToken || 'N/A'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      req.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

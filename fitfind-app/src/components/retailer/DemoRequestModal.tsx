import React, { useState } from 'react';
import { 
  X, 
  Store, 
  Send, 
  CheckCircle2
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

interface DemoRequestModalProps {
  onClose: () => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ onClose }) => {
  const { submitDemoRequest } = useFitFind();

  const [businessName, setBusinessName] = useState('Nile Urban Collective');
  const [contactName, setContactName] = useState('Tarek Zaki');
  const [email, setEmail] = useState('tarek@nileurban.eg');
  const [phone, setPhone] = useState('+20 102 998 1234');
  const [businessType, setBusinessType] = useState('Multi-Branch Clothing Brand');
  const [branchCount, setBranchCount] = useState<number>(3);
  const [existingPosErp, setExistingPosErp] = useState('Shopify POS');
  const [supportsDelivery, setSupportsDelivery] = useState(true);
  const [cities] = useState<string[]>(['Cairo', 'Giza']);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitDemoRequest({
      businessName,
      contactName,
      email,
      phone,
      businessType,
      branchCount,
      existingPosErp,
      supportsDelivery,
      cities,
      notes: 'Submitted via FitFind Landing Page Demo Request Form.'
    });

    triggerConfetti();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Request a Retailer Demo
              </h2>
              <p className="text-xs text-slate-500">
                Join FitFind to connect physical branches to nearby shoppers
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

        {/* Form Body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-in fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-black text-slate-900">
                Demo Request Submitted!
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{contactName}</strong>. The FitFind team has received your application for <strong>{businessName}</strong>. 
                Our platform admin will review your POS details and provision your store organization.
              </p>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  Return to Marketplace
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Business Name & Type */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Store / Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Town Team, Concrete, Boutique"
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business Type
                  </label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  >
                    <option value="Multi-Branch Clothing Brand">Multi-Branch Clothing Brand</option>
                    <option value="Independent Boutique">Independent Boutique</option>
                    <option value="Streetwear Label">Streetwear Label</option>
                    <option value="Footwear & Leather Goods">Footwear & Leather Goods</option>
                  </select>
                </div>
              </div>

              {/* Contact Person & Email */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Contact Person Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@store.com"
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Phone & Branches */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone (+20)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+20 10X XXX XXXX"
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Number of Branches
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={branchCount}
                    onChange={(e) => setBranchCount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Current POS / ERP Software */}
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Existing POS / ERP / Inventory System
                </label>
                <select
                  value={existingPosErp}
                  onChange={(e) => setExistingPosErp(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-indigo-600 shadow-2xs"
                >
                  <option value="Shopify POS">Shopify POS</option>
                  <option value="Odoo ERP v15/v16/v17">Odoo ERP (POS + Inventory)</option>
                  <option value="Square POS / Vend">Square POS / Vend</option>
                  <option value="Custom In-House API">Custom In-House API</option>
                  <option value="Excel / Google Sheets CSV">Excel / CSV Spreadsheets (Fallback)</option>
                </select>
              </div>

              {/* Delivery capability */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">Do you offer local delivery?</span>
                  <span className="text-[11px] text-slate-500">Store drivers or FitFind partner couriers</span>
                </div>
                <input
                  type="checkbox"
                  checked={supportsDelivery}
                  onChange={(e) => setSupportsDelivery(e.target.checked)}
                  className="w-4 h-4 rounded text-slate-900 bg-white border-slate-300"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Demo Application</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

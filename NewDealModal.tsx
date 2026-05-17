import React, { useState } from 'react';
import { X, Building2, User, Phone, Mail, DollarSign, Calendar, Target, Tag, FileText, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VELO_PRODUCTS } from '../constants/products';

interface NewDealModalProps {
  onClose: () => void;
  onSave: (dealData: any) => Promise<void>;
  stages: { id: string; name: string }[];
}

export default function NewDealModal({ onClose, onSave, stages }: NewDealModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    category: 'Cafe',
    product: VELO_PRODUCTS[0].name,
    value: '',
    assignedTo: 'Julian Dubois',
    deadline: '',
    notes: '',
    source: 'Direct Sales',
    stageId: stages[0]?.id || 'new'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-cocoa-900/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-cream-50 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="bg-cocoa-900 p-6 lg:p-8 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Create New CRM Deal</h2>
            <p className="text-cocoa-500 text-sm font-medium">Add a new prospective client to the Velo Cocoa pipeline.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-cocoa-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 lg:p-8 overflow-y-auto flex-1 custom-scrollbar">
          <form id="new-deal-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Business Info */}
            <div>
              <h3 className="text-sm font-bold text-caramel uppercase tracking-widest mb-4 flex items-center gap-2 border-b border-cocoa-500/10 pb-2">
                <Building2 className="w-4 h-4" /> Business Profile
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Company Name *</label>
                  <input required name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" placeholder="e.g. PT Kopi Kenangan" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Customer Category</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none">
                    <option>Cafe</option>
                    <option>Bakery</option>
                    <option>Distributor</option>
                    <option>Hotel</option>
                    <option>Retail</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-bold text-caramel uppercase tracking-widest mb-4 flex items-center gap-2 border-b border-cocoa-500/10 pb-2">
                <User className="w-4 h-4" /> Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Contact Person</label>
                  <input name="contactPerson" value={formData.contactPerson} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" placeholder="Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Phone Number</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" placeholder="+62..." />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" placeholder="email@domain.com" />
                </div>
              </div>
            </div>

            {/* Deal Info */}
            <div>
              <h3 className="text-sm font-bold text-caramel uppercase tracking-widest mb-4 flex items-center gap-2 border-b border-cocoa-500/10 pb-2">
                <Tag className="w-4 h-4" /> Deal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Interested Product / Bundle</label>
                  <select name="product" value={formData.product} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none">
                    {VELO_PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>{p.name} (Rp {p.price.toLocaleString('id-ID')})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Estimated Value (Rp)</label>
                  <input type="number" name="value" value={formData.value} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" placeholder="5000000" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Initial Stage</label>
                  <select name="stageId" value={formData.stageId} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none">
                    {stages.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Marketing Source</label>
                  <select name="source" value={formData.source} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none">
                    <option>Direct Sales</option>
                    <option>Website</option>
                    <option>Social Media</option>
                    <option>Referral</option>
                    <option>Exhibition</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Assigned Employee</label>
                  <input name="assignedTo" value={formData.assignedTo} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Follow-up Deadline</label>
                  <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-cocoa-700 mb-1 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Notes & Negotiation Details
              </label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-white border border-cocoa-500/20 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none resize-none" placeholder="Client requests specific packaging..."></textarea>
            </div>
          </form>
        </div>

        <div className="p-6 lg:p-8 border-t border-cocoa-500/10 bg-white flex justify-end gap-3 shrink-0">
          <button type="button" onClick={onClose} className="px-6 py-3 font-bold text-cocoa-700 bg-cocoa-50 hover:bg-cocoa-100 rounded-xl transition-all">
            Cancel
          </button>
          <button type="submit" form="new-deal-form" disabled={loading} className="px-8 py-3 font-bold text-white bg-caramel hover:bg-cocoa-900 shadow-xl shadow-caramel/20 rounded-xl transition-all flex items-center gap-2 disabled:opacity-70">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Save to Odoo CRM
          </button>
        </div>
      </motion.div>
    </div>
  );
}

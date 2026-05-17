import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  PlusCircle, 
  Clock, 
  DollarSign, 
  MoreHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PIPELINE as MOCK_PIPELINE } from '../constants/mockData';
import { cn } from '../lib/utils';
import { Deal } from '../types';
import CustomerDetailModal from '../components/CustomerDetailModal';
import CallInterface from '../components/CallInterface';
import NewDealModal from '../components/NewDealModal';
import { useOdooLeads, useOdooStages, logOdooCall, updateLeadStage, createOdooLead } from '../hooks/useOdoo';
import { formatIDR } from '../lib/formatters';

export default function CRMPage() {
  const { leads: odooLeads, loading: loadingLeads, setLeads } = useOdooLeads();
  const { stages: odooStages, loading: loadingStages } = useOdooStages();
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [activeCall, setActiveCall] = useState<Deal | null>(null);
  const [isNewDealOpen, setIsNewDealOpen] = useState(false);

  const stages = useMemo(() => {
    if (odooStages.length > 0) {
      return odooStages.map((s, idx) => ({
        id: s.id.toString(),
        name: s.name,
        color: idx === 0 ? 'border-blue-400' : 
               idx === 1 ? 'border-indigo-400' :
               idx === 2 ? 'border-orange-400' :
               idx === odooStages.length - 1 ? 'border-green-500' : 'border-caramel'
      }));
    }
    return [
      { id: 'new', name: 'New Lead', color: 'border-blue-400' },
      { id: 'contacted', name: 'Contacted', color: 'border-indigo-400' },
      { id: 'negotiation', name: 'Negotiation', color: 'border-orange-400' },
      { id: 'quotation', name: 'Quotation Sent', color: 'border-caramel' },
      { id: 'payment', name: 'Waiting Payment', color: 'border-gold' },
      { id: 'won', name: 'Closed Won', color: 'border-green-500' },
    ];
  }, [odooStages]);

  const pipelineData = useMemo(() => {
    // Map Odoo leads to our internal Deal format
    const mappedOdooDeals: Deal[] = odooLeads.map(lead => ({
      id: lead.id.toString(),
      companyName: lead.name,
      contactPerson: lead.partner_id ? lead.partner_id[1] : 'Unknown',
      email: lead.email_from || '',
      phone: lead.phone || '',
      value: lead.expected_revenue || 0,
      status: lead.stage_id ? lead.stage_id[1] : 'New Lead',
      owner: 'Odoo ERP',
      ownerId: 'odoo',
      stageId: lead.stage_id ? lead.stage_id[0].toString() : 'new',
      history: [],
      createdAt: new Date().toISOString()
    }));

    const data = stages.map(stage => ({
      id: stage.id,
      name: stage.name,
      deals: mappedOdooDeals.filter(d => {
        // If we have actual stage IDs from Odoo, match by ID
        if (odooStages.length > 0) {
          return d.stageId === stage.id;
        }
        // Fallback to string matching for mock stages
        const stageName = d.status.toLowerCase();
        if (stageName.includes('new')) return stage.id === 'new';
        if (stageName.includes('qualified') || stageName.includes('contact')) return stage.id === 'contacted';
        if (stageName.includes('proposition') || stageName.includes('nego')) return stage.id === 'negotiation';
        if (stageName.includes('quotation')) return stage.id === 'quotation';
        if (stageName.includes('wait') || stageName.includes('pay')) return stage.id === 'payment';
        if (stageName.includes('won')) return stage.id === 'won';
        return false;
      })
    }));

    // If we have actual stages from Odoo, use them even if we have no leads!
    // Never fallback to mock data if connected to Odoo, otherwise dummy cards will crash the drag-and-drop.
    if (odooStages.length > 0) {
      return data;
    }

    // Only fallback to mock if we have no Odoo data at all (meaning not connected)
    return MOCK_PIPELINE;
  }, [odooLeads, stages, odooStages]);

  const handleCallEnd = async (notes: string, duration: number) => {
    if (activeCall) {
      const mins = Math.floor(duration / 60);
      const secs = duration % 60;
      const durText = `[Duration: ${mins}m ${secs}s] `;
      const callData = {
        date: new Date().toLocaleDateString('id-ID'),
        type: 'Call' as const,
        note: notes || 'Panggilan selesai (ERP Sync)'
      };

      try {
        await logOdooCall(activeCall.id, durText + (notes || 'Panggilan via ERP App'));
        console.log('Call logged successfully to Odoo');
        
        // Add to local history for immediate feedback
        activeCall.history.unshift(callData);
        activeCall.lastContacted = new Date().toISOString();
      } catch (err) {
        console.error('Failed to log call to Odoo:', err);
      }
    }
    setActiveCall(null);
  };

  const handleDragStart = (e: React.DragEvent, deal: Deal) => {
    e.dataTransfer.setData('dealId', deal.id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetStageId: string) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('dealId');
    if (!dealId) return;

    const targetStage = stages.find(s => s.id === targetStageId);
    if (!targetStage) return;

    // Cek apakah data berasal dari Odoo
    if (odooStages.length > 0) {
      const originalLeads = [...odooLeads];
      
      // Optimistic update
      if (setLeads) {
        setLeads(current => current.map(lead => 
          lead.id.toString() === dealId 
            ? { ...lead, stage_id: [parseInt(targetStageId), targetStage.name] as [number, string] }
            : lead
        ));
      }

      try {
        await updateLeadStage(dealId, targetStageId);
      } catch (err) {
        console.error('Failed to update stage in Odoo', err);
        // Revert jika gagal
        if (setLeads) setLeads(originalLeads);
        alert('Gagal memindahkan prospek ke tahap baru di Odoo. Silakan coba lagi.');
      }
    } else {
      // Jika menggunakan mock data, kita tidak menyimpannya ke server
      alert('Anda menggunakan mode offline/mock data. Mohon atur ODOO_URL untuk sinkronisasi ke server.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-cocoa-900">CRM Sales Pipeline</h2>
          <p className="text-sm text-cocoa-500 font-medium">Manage and track your customer leads through Odoo-integrated stages.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cocoa-400" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="pl-10 pr-4 py-2 bg-white border border-cocoa-500/10 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-caramel/20 w-48 xl:w-64"
            />
          </div>
          <button className="p-2 bg-white border border-cocoa-500/10 rounded-xl text-cocoa-700 hover:bg-cocoa-50">
            <Filter className="w-4 h-4" />
          </button>
          <button onClick={() => setIsNewDealOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-cocoa-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-cocoa-900/20 hover:bg-caramel transition-all">
            <PlusCircle className="w-4 h-4" />
            New Deal
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar min-h-[600px]">
        {stages.map((stage) => {
          const stageData = pipelineData.find(s => s.id === stage.id) || { deals: [] };
          return (
            <div key={stage.id} className="flex-shrink-0 w-80 flex flex-col">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <span className={cn("w-2 h-2 rounded-full", stage.color.replace('border-', 'bg-'))}></span>
                  <span className="font-bold text-cocoa-900 text-[11px] uppercase tracking-widest">{stage.name}</span>
                  <span className="bg-cocoa-500/10 text-cocoa-700 px-1.5 py-0.5 rounded text-[9px] font-extrabold">{stageData.deals.length}</span>
                </div>
                <button className="text-cocoa-400 hover:text-cocoa-700">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              <div 
                className="flex-1 bg-cocoa-500/5 rounded-[2rem] p-3 border border-cocoa-500/5 space-y-3"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
              >
                {stageData.deals.map((deal) => (
                  <motion.div 
                    key={deal.id}
                    draggable
                    onDragStart={(e: any) => handleDragStart(e, deal)}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedDeal(deal)}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-cocoa-500/10 group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[9px] font-bold text-cocoa-400 uppercase tracking-wider">{deal.status}</span>
                      <div className="w-6 h-6 rounded-lg bg-cocoa-50 flex items-center justify-center text-[10px] font-bold text-cocoa-700">
                        {deal.owner[0]}
                      </div>
                    </div>
                    
                    <h4 className="font-bold text-cocoa-900 text-sm mb-4 group-hover:text-caramel transition-colors">{deal.companyName}</h4>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-dashed border-cocoa-100">
                      <div className="flex items-center gap-1 text-green-600 font-bold text-xs">
                        {formatIDR(deal.value)}
                      </div>
                      <div className="flex items-center gap-1 text-cocoa-400">
                        <Clock className="w-3 h-3" />
                        <span className="text-[9px] font-bold">Live</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <button onClick={() => setIsNewDealOpen(true)} className="w-full py-4 border-2 border-dashed border-cocoa-500/10 rounded-2xl text-cocoa-400 hover:border-caramel/30 hover:text-caramel transition-all flex items-center justify-center gap-2 group">
                  <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Quick Add</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedDeal && (
          <CustomerDetailModal 
            deal={selectedDeal} 
            onClose={() => setSelectedDeal(null)} 
            onCall={() => {
              setActiveCall(selectedDeal);
              setSelectedDeal(null);
            }}
          />
        )}
        {activeCall && (
          <CallInterface 
            deal={activeCall} 
            onEnd={(notes, duration) => handleCallEnd(notes, duration)}
            onClose={() => setActiveCall(null)}
          />
        )}
        {isNewDealOpen && (
          <NewDealModal 
            stages={stages}
            onClose={() => setIsNewDealOpen(false)}
            onSave={async (data) => {
              const res = await createOdooLead(data);
              if (setLeads) {
                // Tambahkan optimistic deal agar tidak perlu reload
                const targetStage = stages.find(s => s.id === data.stageId);
                const newLead = {
                  id: res.id,
                  name: data.companyName,
                  partner_id: false as false,
                  email_from: data.email || false,
                  phone: data.phone || false,
                  planned_revenue: parseFloat(data.value) || 0,
                  stage_id: targetStage ? [parseInt(targetStage.id), targetStage.name] as [number, string] : [1, 'New Lead'] as [number, string],
                  description: `Interested Product: ${data.product}`
                };
                setLeads(prev => [newLead, ...prev]);
              }
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

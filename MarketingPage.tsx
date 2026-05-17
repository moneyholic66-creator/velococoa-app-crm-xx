import React, { useState } from 'react';
import MarketingAnalytics from '../components/MarketingAnalytics';
import { motion } from 'motion/react';
import { Target, Users, Mail, PieChart, DollarSign, X, ExternalLink, Calendar, MousePointerClick } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { formatIDR } from '../lib/formatters';

import { useOdooMarketing } from '../hooks/useOdoo';

export default function MarketingPage() {
  const { campaigns: odooCampaigns, loading } = useOdooMarketing();
  
  const kampanye = odooCampaigns.length > 0 ? odooCampaigns.map(c => ({
    id: c.id,
    name: c.name,
    status: c.state === 'done' ? 'Completed' : (c.state === 'sending' ? 'Active' : 'Scheduled'),
    reach: c.sent.toString(),
    conv: c.clicked > 0 ? ((c.clicked / c.sent) * 100).toFixed(1) + '%' : '0%',
    cost: 0 // Odoo mailing doesn't usually track cost directly in this model
  })) : [
    { id: 1, name: 'Ramadan Cocoa Gift Set 2026', status: 'Active', reach: '45.2k', conv: '3.4%', cost: 12000000, delivered: 45200, opened: 12500, clicked: 1530 },
    { id: 2, name: 'B2B Pastry Expo Jakarta', status: 'Scheduled', reach: '--', conv: '--', cost: 25000000, delivered: 0, opened: 0, clicked: 0 },
    { id: 3, name: 'Dark Chocolate Series Launch', status: 'Completed', reach: '12.8k', conv: '4.1%', cost: 8500000, delivered: 12800, opened: 6400, clicked: 524 },
    { id: 4, name: 'Influencer Collab Q1', status: 'Completed', reach: '120k', conv: '1.2%', cost: 35000000, delivered: 120000, opened: 45000, clicked: 1440 },
  ];

  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  const [isAllCampaignsOpen, setIsAllCampaignsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-cocoa-900">Pemasaran & Analitik</h2>
        <p className="text-sm text-cocoa-500 font-medium">Lacak performa kampanye dan metrik konversi PT. Velo Cocoa.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Email Open Rate', value: '64.2%', icon: Mail, color: 'text-blue-500' },
          { label: 'Conversion', value: '4.8%', icon: Target, color: 'text-green-500' },
          { label: 'Ad Spend (MTD)', value: formatIDR(45000000), icon: DollarSign, color: 'text-caramel' },
          { label: 'Growth Target', value: '82%', icon: PieChart, color: 'text-cocoa-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-cocoa-500/10 shadow-sm">
             <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-2xl bg-cream-50", s.color)}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">{s.label}</p>
                  <h4 className="text-xl font-bold text-cocoa-900">{s.value}</h4>
                </div>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <MarketingAnalytics />
        </div>
        <div className="bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm">
           <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm mb-6">Recent Campaigns</h3>
           <div className="space-y-4">
             {kampanye.slice(0, 2).map((k, i) => (
               <div key={i} onClick={() => setSelectedCampaign(k)} className="p-4 bg-cream-50 rounded-2xl border border-cocoa-500/5 group hover:border-caramel/30 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-cocoa-900 text-sm group-hover:text-caramel transition-colors">{k.name}</h4>
                    <span className={cn(
                      "text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-widest",
                      k.status === 'Active' ? "bg-green-100 text-green-700" :
                      k.status === 'Scheduled' ? "bg-blue-100 text-blue-700" :
                      "bg-cocoa-100 text-cocoa-500"
                    )}>{k.status}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">
                    <span>Reach: {k.reach}</span>
                    <span>Cost: {formatIDR(k.cost)}</span>
                  </div>
               </div>
             ))}
           </div>
           
           <button onClick={() => setIsAllCampaignsOpen(true)} className="w-full mt-8 py-3 bg-white border border-cocoa-200 text-cocoa-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-cream-50 transition-all">
             See All Campaigns
           </button>
        </div>
      </div>

      <AnimatePresence>
        {isAllCampaignsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAllCampaignsOpen(false)}
              className="absolute inset-0 bg-cocoa-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-cream-50 rounded-[2.5rem] shadow-2xl p-8 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-cocoa-900">All Campaigns</h3>
                  <p className="text-xs font-bold text-cocoa-500 uppercase tracking-widest mt-1">Marketing Pipeline</p>
                </div>
                <button onClick={() => setIsAllCampaignsOpen(false)} className="p-3 bg-white hover:bg-cocoa-50 rounded-2xl transition-all shadow-sm">
                  <X className="w-6 h-6 text-cocoa-400" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {kampanye.map((k, i) => (
                  <div key={i} onClick={() => { setIsAllCampaignsOpen(false); setSelectedCampaign(k); }} className="p-6 bg-white rounded-3xl border border-cocoa-500/10 group hover:border-caramel/30 hover:shadow-xl transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-cream-50 rounded-2xl flex items-center justify-center group-hover:bg-caramel/10 transition-colors">
                        <Mail className="w-5 h-5 text-caramel" />
                      </div>
                      <span className={cn(
                        "text-[9px] font-extrabold px-2 py-1 rounded-full uppercase tracking-widest",
                        k.status === 'Active' ? "bg-green-100 text-green-700" :
                        k.status === 'Scheduled' ? "bg-blue-100 text-blue-700" :
                        "bg-cocoa-100 text-cocoa-500"
                      )}>{k.status}</span>
                    </div>
                    <h4 className="font-bold text-cocoa-900 text-lg mb-2 group-hover:text-caramel transition-colors">{k.name}</h4>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-cocoa-50">
                      <div>
                        <p className="text-[9px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Reach</p>
                        <p className="font-bold text-cocoa-800">{k.reach}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Conversion</p>
                        <p className="font-bold text-green-600">{k.conv}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCampaign && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCampaign(null)}
              className="absolute inset-0 bg-cocoa-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl p-8"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-cream-50 rounded-2xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-caramel" />
                  </div>
                  <div>
                    <span className={cn(
                      "text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest mb-2 inline-block",
                      selectedCampaign.status === 'Active' ? "bg-green-100 text-green-700" :
                      selectedCampaign.status === 'Scheduled' ? "bg-blue-100 text-blue-700" :
                      "bg-cocoa-100 text-cocoa-500"
                    )}>{selectedCampaign.status}</span>
                    <h3 className="text-2xl font-bold text-cocoa-900">{selectedCampaign.name}</h3>
                  </div>
                </div>
                <button onClick={() => setSelectedCampaign(null)} className="p-3 bg-cream-50 hover:bg-cocoa-100 rounded-2xl transition-all">
                  <X className="w-6 h-6 text-cocoa-700" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-cocoa-50 rounded-2xl">
                  <Mail className="w-4 h-4 text-cocoa-400 mb-2" />
                  <p className="text-[9px] font-bold text-cocoa-500 uppercase tracking-widest">Delivered</p>
                  <p className="text-lg font-bold text-cocoa-900">{selectedCampaign.delivered?.toLocaleString() || selectedCampaign.reach}</p>
                </div>
                <div className="p-4 bg-cocoa-50 rounded-2xl">
                  <Users className="w-4 h-4 text-blue-500 mb-2" />
                  <p className="text-[9px] font-bold text-cocoa-500 uppercase tracking-widest">Opened</p>
                  <p className="text-lg font-bold text-cocoa-900">{selectedCampaign.opened?.toLocaleString() || '--'}</p>
                </div>
                <div className="p-4 bg-cocoa-50 rounded-2xl">
                  <MousePointerClick className="w-4 h-4 text-caramel mb-2" />
                  <p className="text-[9px] font-bold text-cocoa-500 uppercase tracking-widest">Clicked</p>
                  <p className="text-lg font-bold text-cocoa-900">{selectedCampaign.clicked?.toLocaleString() || '--'}</p>
                </div>
                <div className="p-4 bg-cocoa-50 rounded-2xl">
                  <DollarSign className="w-4 h-4 text-green-600 mb-2" />
                  <p className="text-[9px] font-bold text-cocoa-500 uppercase tracking-widest">Cost</p>
                  <p className="text-sm font-bold text-green-600 mt-1">{formatIDR(selectedCampaign.cost)}</p>
                </div>
              </div>

              <div className="p-6 bg-cream-50 border border-cocoa-100 rounded-3xl">
                <h4 className="text-xs font-bold text-cocoa-900 uppercase tracking-widest mb-4">Performance Insights</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-cocoa-500">Open Rate</span>
                    <span className="font-bold text-cocoa-900">
                      {selectedCampaign.opened && selectedCampaign.delivered ? ((selectedCampaign.opened / selectedCampaign.delivered) * 100).toFixed(1) + '%' : '--'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-cocoa-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 rounded-full" style={{ width: selectedCampaign.opened ? `${(selectedCampaign.opened / selectedCampaign.delivered) * 100}%` : '0%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm pt-4">
                    <span className="font-bold text-cocoa-500">Click-through Rate</span>
                    <span className="font-bold text-green-600">{selectedCampaign.conv}</span>
                  </div>
                  <div className="w-full h-2 bg-cocoa-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: selectedCampaign.conv === '--' ? '0%' : selectedCampaign.conv }}></div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                 <button 
                   onClick={() => window.open(`https://www.ptrfserp.com/web#id=${selectedCampaign.id}&model=mailing.mailing&view_type=form`, '_blank')}
                   className="flex items-center gap-2 px-6 py-3 bg-cocoa-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-caramel transition-all"
                 >
                   View in Odoo <ExternalLink className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

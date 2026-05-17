import React, { useMemo } from 'react';
import { Plus, Target, Filter, FileSignature, Trophy, Building2, ArrowRight } from 'lucide-react';
import { PIPELINE as MOCK_PIPELINE } from '../constants/mockData';
import { cn } from '../lib/utils';
import { useOdooLeads, useOdooStages } from '../hooks/useOdoo';
import { formatIDR } from '../lib/formatters';
import { motion } from 'motion/react';

export default function SalesPipeline({ onOpenCRM }: { onOpenCRM?: () => void }) {
  const { leads, loading: loadingLeads } = useOdooLeads();
  const { stages, loading: loadingStages } = useOdooStages();

  const pipeline = useMemo(() => {
    if (leads.length > 0 && stages.length > 0) {
      return stages.slice(0, 4).map(s => ({
        id: s.id.toString(),
        name: s.name,
        deals: leads.filter(l => l.stage_id?.[0] === s.id).slice(0, 3).map(l => ({
          id: l.id.toString(),
          companyName: l.name,
          value: formatIDR(l.planned_revenue),
          status: l.stage_id?.[1] || 'New'
        }))
      }));
    }
    
    if (leads.length > 0) {
      return [
        { id: '1', name: 'New Lead', deals: leads.filter(l => l.stage_id?.[1] === 'New').slice(0, 3).map(l => ({ id: l.id.toString(), companyName: l.name, value: formatIDR(l.planned_revenue), status: 'Hot' })) },
        { id: '2', name: 'Qualified', deals: leads.filter(l => l.stage_id?.[1] === 'Qualified').slice(0, 3).map(l => ({ id: l.id.toString(), companyName: l.name, value: formatIDR(l.planned_revenue), status: 'Warm' })) },
        { id: '3', name: 'Proposition', deals: leads.filter(l => l.stage_id?.[1] === 'Proposition').slice(0, 3).map(l => ({ id: l.id.toString(), companyName: l.name, value: formatIDR(l.planned_revenue), status: 'Open' })) },
        { id: '4', name: 'Won', deals: leads.filter(l => l.stage_id?.[1] === 'Won').slice(0, 3).map(l => ({ id: l.id.toString(), companyName: l.name, value: formatIDR(l.planned_revenue), status: 'Closed' })) },
      ];
    }
    
    return MOCK_PIPELINE;
  }, [leads, stages]);

  const stageStyles = [
    { bg: 'bg-cream-50', border: 'border-cocoa-200', text: 'text-cocoa-700', icon: Target, isDark: false },
    { bg: 'bg-orange-50/50', border: 'border-orange-200', text: 'text-orange-600', icon: Filter, isDark: false },
    { bg: 'bg-blue-50/50', border: 'border-blue-200', text: 'text-blue-600', icon: FileSignature, isDark: false },
    { bg: 'bg-cocoa-900', border: 'border-cocoa-800', text: 'text-caramel', icon: Trophy, isDark: true },
  ];

  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-cocoa-500/10 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-cocoa-100">
        <div>
          <h3 
            onClick={onOpenCRM}
            className="text-sm font-bold text-cocoa-900 uppercase tracking-widest flex items-center gap-2 cursor-pointer hover:text-caramel transition-colors"
          >
            CRM Sales Pipeline
            {(loadingLeads || loadingStages) && (
              <div className="w-2 h-2 rounded-full bg-caramel animate-pulse"></div>
            )}
          </h3>
          <p className="text-[10px] font-bold text-cocoa-400 mt-1 uppercase">Odoo Live Integration</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-4 py-2 bg-cocoa-900 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-caramel transition-all shadow-lg shadow-cocoa-900/20">
            <Plus className="w-3 h-3" />
            Add Deal
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 flex-1">
        {pipeline.map((stage, idx) => {
          const style = stageStyles[idx] || stageStyles[0];
          const Icon = style.icon;

          return (
            <div key={stage.id} className={cn(
              "p-4 rounded-[2rem] border flex flex-col items-stretch relative overflow-hidden",
              style.bg, style.border
            )}>
              {style.isDark && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-caramel/10 blur-[30px] rounded-full pointer-events-none"></div>
              )}
              
              <div className="flex items-center justify-between mb-6 relative z-10 px-2 pt-2">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shadow-sm",
                    style.isDark ? "bg-white/10 text-caramel" : "bg-white text-cocoa-500"
                  )}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={cn(
                    "text-[11px] font-extrabold uppercase tracking-widest",
                    style.isDark ? "text-white" : "text-cocoa-900"
                  )}>{stage.name}</span>
                </div>
                <span className={cn(
                  "text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-inner",
                  style.isDark ? "bg-white/10 text-white" : "bg-white text-cocoa-700"
                )}>{stage.deals.length}</span>
              </div>

              <div className="space-y-3 relative z-10 flex-1">
                {stage.deals.map((deal, dealIdx) => (
                  <motion.div 
                    key={deal.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 + dealIdx * 0.05 }}
                    className={cn(
                      "p-4 rounded-2xl shadow-sm border text-[11px] font-bold transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer group",
                      style.isDark 
                        ? "bg-white/5 border-white/10 hover:bg-white/10" 
                        : "bg-white border-transparent hover:border-caramel/30"
                    )}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0",
                        style.isDark ? "bg-caramel text-white" : "bg-cocoa-50 text-cocoa-700"
                      )}>
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <p className={cn(
                          "truncate text-[11px] font-extrabold mb-1",
                          style.isDark ? "text-white" : "text-cocoa-900"
                        )}>{deal.companyName}</p>
                        <p className={cn(
                          "text-[9px] uppercase tracking-widest",
                          style.text
                        )}>{deal.status}</p>
                      </div>
                    </div>
                    
                    <div className={cn(
                      "flex justify-between items-center pt-3 border-t border-dashed",
                      style.isDark ? "border-white/20" : "border-cocoa-100"
                    )}>
                      <span className={cn(
                        "text-xs font-black",
                        style.isDark ? "text-caramel" : "text-cocoa-900"
                      )}>{deal.value}</span>
                      <ArrowRight className={cn(
                        "w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0",
                        style.isDark ? "text-caramel" : "text-cocoa-400"
                      )} />
                    </div>
                  </motion.div>
                ))}
                
                {stage.deals.length === 0 && (
                  <div className={cn(
                    "flex flex-col items-center justify-center py-8 text-center",
                    style.isDark ? "text-white/40" : "text-cocoa-300"
                  )}>
                    <div className="w-10 h-10 border-2 border-dashed border-current rounded-full flex items-center justify-center mb-2 opacity-50">
                      <Plus className="w-4 h-4" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">No Deals</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { CreditCard, AlertCircle, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import { cn } from '../lib/utils';
import { useOdooAccounting } from '../hooks/useOdoo';
import { formatIDR } from '../lib/formatters';

export default function AccountingOverview({ onOpenAccounting }: { onOpenAccounting?: () => void }) {
  const { invoices, loading } = useOdooAccounting();

  const paidTotal = invoices
    .filter(inv => inv.payment_state === 'paid')
    .reduce((sum, inv) => sum + inv.amount_total, 0);

  const pendingTotal = invoices
    .filter(inv => inv.payment_state === 'not_paid')
    .reduce((sum, inv) => sum + inv.amount_total, 0);

  const overdueTotal = invoices
    .filter(inv => inv.payment_state === 'not_paid' && new Date(inv.invoice_date) < new Date())
    .reduce((sum, inv) => sum + inv.amount_total, 0);

  const topCustomers = invoices.length > 0 ? Array.from(new Set(invoices.map(inv => inv.partner_id[1])))
    .slice(0, 3)
    .map(name => {
      const total = invoices.filter(inv => inv.partner_id[1] === name).reduce((sum, inv) => sum + inv.amount_total, 0);
      return { name, revenue: formatIDR(total), growth: '+5%' };
    }) : [
      { name: 'Mandiri Sejahtera', revenue: formatIDR(45200000), growth: '+15%' },
      { name: 'Gourmet Pastry Hub', revenue: formatIDR(32100000), growth: '+8%' },
      { name: 'International Hotel Group', revenue: formatIDR(18400000), growth: '+22%' },
    ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8 mt-2">
      <div className="xl:col-span-3 bg-white rounded-3xl p-6 shadow-sm border border-cocoa-500/10">
        <h3 
          onClick={onOpenAccounting}
          className="text-sm font-bold text-cocoa-900 uppercase tracking-widest mb-6 cursor-pointer hover:text-caramel transition-colors inline-flex items-center gap-2"
        >
          Payment & Accounting
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Paid Invoices', val: formatIDR(paidTotal), icon: CheckCircle2, color: 'text-green-600', valColor: 'text-green-600' },
            { label: 'Pending', val: formatIDR(pendingTotal), icon: CreditCard, color: 'text-cocoa-500', valColor: 'text-cocoa-900' },
            { label: 'Overdue', val: formatIDR(overdueTotal), icon: AlertCircle, color: 'text-red-500', valColor: 'text-red-500' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-cream-50 border border-cocoa-500/10">
               <div className="text-[10px] font-bold text-cocoa-500 uppercase mb-1">{stat.label}</div>
               <div className={cn("text-xl font-bold line-clamp-1", stat.valColor)}>{stat.val}</div>
               <div className="mt-2 h-1 w-full bg-cocoa-500/10 rounded-full overflow-hidden">
                 <div className="h-full bg-cocoa-500/20" style={{ width: '60%' }}></div>
               </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
             <div className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest mb-2 border-b border-cocoa-100 pb-1">Top Customers</div>
             {topCustomers.map((cust) => (
               <div key={cust.name} className="flex items-center justify-between py-1 animate-in fade-in slide-in-from-left-2 duration-300">
                 <span className="text-[11px] font-bold text-cocoa-900 line-clamp-1">{cust.name}</span>
                 <span className="text-[11px] font-bold text-cocoa-700 whitespace-nowrap">{cust.revenue}</span>
               </div>
             ))}
          </div>
          <div className="bg-cream-50 rounded-2xl p-4 flex flex-col justify-center border border-cocoa-500/5">
             <div className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest mb-4">Revenue Trend</div>
             <div className="h-10 flex items-end gap-1 px-1">
                {[30, 50, 70, 40, 90, 60, 45].map((h, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "flex-1 rounded-t-sm transition-all duration-500",
                      i === 4 ? "bg-caramel" : "bg-cocoa-800/20"
                    )} 
                    style={{ height: `${h}%` }}
                  ></div>
                ))}
             </div>
          </div>
        </div>
      </div>

      <div className="bg-cocoa-900 rounded-3xl p-6 shadow-xl text-white flex flex-col relative overflow-hidden">
        <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Performance</h3>
        <p className="text-cocoa-500 text-[10px] font-bold uppercase mb-6 tracking-tighter">Growth metrics</p>
        
        <div className="space-y-5 flex-1">
          {[
            { label: 'Follow-ups', val: '24', p: 75 },
            { label: 'Closed', val: '12', p: 45 },
            { label: 'Response', val: '1.4h', p: 90 },
          ].map((metric) => (
            <div key={metric.label}>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-cocoa-500 mb-1.5">
                <span>{metric.label}</span>
                <span className="text-white">{metric.val}</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full">
                <div 
                  className="h-full bg-caramel rounded-full shadow-[0_0_8px_rgba(210,105,30,0.5)]" 
                  style={{ width: `${metric.p}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 text-[10px] font-bold uppercase tracking-widest transition-all">
          Executive Reports
        </button>
      </div>
    </div>
  );
}

import React from 'react';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  FileDown, 
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  MoreVertical
} from 'lucide-react';
import { motion } from 'motion/react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { SALES_TARGET_DATA } from '../constants/mockData';
import { cn } from '../lib/utils';
import { formatIDR } from '../lib/formatters';
import { useOdooAccounting } from '../hooks/useOdoo';

export default function AccountingPage() {
  const { invoices: odooInvoices, loading } = useOdooAccounting();

  // Calculate stats from Odoo invoices
  const totalRevenue = odooInvoices
    .filter(inv => inv.payment_state === 'paid')
    .reduce((sum, inv) => sum + inv.amount_total, 0);

  const outstanding = odooInvoices
    .filter(inv => inv.payment_state !== 'paid')
    .reduce((sum, inv) => sum + inv.amount_total, 0);

  const paidCount = odooInvoices.filter(inv => inv.payment_state === 'paid').length;
  const overdueCount = odooInvoices.filter(inv => inv.payment_state === 'not_paid' && new Date(inv.invoice_date) < new Date()).length;

  const stats = [
    { label: 'Total Revenue', value: formatIDR(totalRevenue || 428240000), trend: '+12.5%', isPos: true, icon: ArrowUpRight },
    { label: 'Unpaid Invoice', value: formatIDR(outstanding || 14200000), trend: '-2.4%', isPos: false, icon: Clock },
    { label: 'Paid Invoices', value: paidCount.toString() || '1,242', trend: '+8.1%', isPos: true, icon: CheckCircle2 },
    { label: 'Overdue Count', value: overdueCount.toString() || '3', trend: '+1.2%', isPos: false, icon: AlertCircle },
  ];

  const displayInvoices = odooInvoices.length > 0 ? odooInvoices.map(inv => ({
    id: inv.name,
    client: inv.partner_id ? inv.partner_id[1] : 'Unknown',
    date: inv.invoice_date,
    amount: formatIDR(inv.amount_total),
    status: inv.payment_state === 'paid' ? 'Paid' : (new Date(inv.invoice_date) < new Date() ? 'Overdue' : 'Pending')
  })) : [
    { id: 'INV-2026-001', client: 'PT Aroma Nusantara', date: 'May 15, 2026', amount: formatIDR(12400000), status: 'Paid' },
    { id: 'INV-2026-002', client: 'Cafe Senja Biru', date: 'May 14, 2026', amount: formatIDR(4200000), status: 'Pending' },
    { id: 'INV-2026-003', client: 'Hotel Bintang Lima', date: 'May 12, 2026', amount: formatIDR(8900000), status: 'Overdue' },
    { id: 'INV-2026-004', client: 'PT Rasa Manis', date: 'May 10, 2026', amount: formatIDR(15600000), status: 'Paid' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cocoa-900">Accounting Dashboard</h2>
          <p className="text-sm text-cocoa-500 font-medium">Real-time financial status and invoice management.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-cocoa-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-caramel transition-all">
          <FileDown className="w-4 h-4" />
          Export Reports
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-cocoa-500/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-cream-50 rounded-lg">
                <stat.icon className={cn("w-5 h-5", stat.isPos ? "text-green-600" : "text-caramel")} />
              </div>
              <span className={cn(
                "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                stat.isPos ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
              )}>{stat.trend}</span>
            </div>
            <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-cocoa-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm">Revenue Flow</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-2 text-[10px] font-bold text-cocoa-400">
                <div className="w-2 h-2 rounded-full bg-caramel"></div> Actual
              </span>
              <span className="flex items-center gap-2 text-[10px] font-bold text-cocoa-400">
                <div className="w-2 h-2 rounded-full bg-cocoa-100"></div> Target
              </span>
            </div>
          </div>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={SALES_TARGET_DATA}>
                 <defs>
                   <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#D2691E" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#D2691E" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3D2B1F" opacity={0.05} />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} />
                 <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} />
                 <Tooltip />
                 <Area type="monotone" dataKey="revenue" stroke="#D2691E" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                 <Area type="monotone" dataKey="target" stroke="#8D7B68" strokeDasharray="5 5" fillOpacity={0} />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm">
          <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm mb-6">Quick Filters</h3>
          <div className="space-y-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cocoa-400" />
              <input type="text" placeholder="Search Invoices..." className="w-full bg-cream-50 border-none rounded-xl py-3 pl-10 text-xs font-bold outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 bg-cream-50 rounded-xl text-[10px] font-bold text-cocoa-900 uppercase">Paid Only</button>
              <button className="py-3 bg-cream-50 rounded-xl text-[10px] font-bold text-cocoa-900 uppercase">Unpaid</button>
            </div>
            <div className="p-4 bg-cocoa-900 rounded-2xl text-white">
              <p className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest mb-1">Total Unpaid Invoice</p>
              <h4 className="text-xl font-bold">{formatIDR(18450000)}</h4>
              <button className="w-full mt-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-bold uppercase transition-all">Send Reminders</button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm overflow-hidden">
        <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm mb-6">Recent Invoices</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-cocoa-100 text-left">
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Invoice ID</th>
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Client Name</th>
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Due Date</th>
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Total Amount</th>
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Status</th>
                <th className="pb-4 text-[10px] font-extrabold text-cocoa-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cocoa-50">
              {displayInvoices.map((inv) => (
                <tr key={inv.id} className="group hover:bg-cream-50 transition-colors">
                  <td className="py-4 text-xs font-bold text-cocoa-900">{inv.id}</td>
                  <td className="py-4 text-xs font-bold text-cocoa-800">{inv.client}</td>
                  <td className="py-4 text-xs font-bold text-cocoa-500">{inv.date}</td>
                  <td className="py-4 text-xs font-bold text-cocoa-900">{inv.amount}</td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider",
                      inv.status === 'Paid' ? "bg-green-100 text-green-700" :
                      inv.status === 'Pending' ? "bg-orange-100 text-orange-700" :
                      "bg-red-100 text-red-700"
                    )}>{inv.status}</span>
                  </td>
                  <td className="py-4">
                    <button className="p-2 hover:bg-white rounded-lg transition-all">
                      <MoreVertical className="w-4 h-4 text-cocoa-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

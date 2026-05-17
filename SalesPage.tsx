import React from 'react';
import { ShoppingCart, Package, TrendingUp, Star, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { formatIDR } from '../lib/formatters';
import { useOdooSales } from '../hooks/useOdoo';

export default function SalesPage() {
  const { orders: odooOrders, loading } = useOdooSales();
  const products = [
    { name: 'Coklat Bubuk 500g', stock: '2,400 kg', sales: formatIDR(124000000), trend: '+15%', img: '/coklat bubuk.jpeg', isImage: true },
    { name: 'Susu Coklat Premium 500g', stock: '850 kg', sales: formatIDR(82000000), trend: '+8%', img: '/susu coklat.jpeg', isImage: true },
    { name: 'Paket Bundling Spesial Velococoa', stock: '120 paket', sales: formatIDR(148000000), trend: '+22%', img: '/bundling.png', isImage: true },
    { name: 'Hampers Akhir Tahun Korporat', stock: '320 paket', sales: formatIDR(35000000), trend: '+12%', img: '/hampers.png', isImage: true },
  ];

  const displayOrders = odooOrders.length > 0 ? odooOrders.map(o => ({
    client: o.partner_id ? o.partner_id[1] : 'Unknown',
    value: formatIDR(o.amount_total),
    product: o.name,
    status: o.state.toUpperCase()
  })) : [
    { client: 'Mandiri Sejahtera', value: formatIDR(45000000), product: 'Coklat Bubuk 500g (Bulk)', status: 'Quotation' },
    { client: 'Gourmet Pastry Hub', value: formatIDR(12800000), product: 'Susu Coklat Premium 250g', status: 'Order' },
    { client: 'International Hotel Group', value: formatIDR(22400000), product: 'Hampers Akhir Tahun Korporat', status: 'Payment' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-cocoa-900">Sales Monitoring</h2>
          <p className="text-sm text-cocoa-500 font-medium">Track your product performance and high-value orders.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-4 py-2 rounded-xl border border-cocoa-500/10 flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold">
               <TrendingUp className="w-4 h-4" />
             </div>
             <div>
               <p className="text-[9px] font-bold text-cocoa-400 uppercase tracking-widest">Growth</p>
               <p className="text-sm font-bold text-cocoa-900">+18.4%</p>
             </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm relative overflow-hidden">
           <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
             <Package className="w-4 h-4 text-caramel" />
             Best Selling Products
           </h3>
           <div className="space-y-4">
             {products.map((p, i) => (
               <div key={i} className="group p-4 bg-cream-50 rounded-2xl border border-transparent hover:border-caramel/20 transition-all flex items-center justify-between">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-2xl group-hover:scale-110 transition-transform overflow-hidden">
                     {(p as any).isImage ? <img src={p.img} alt={p.name} className="w-full h-full object-cover" /> : p.img}
                   </div>
                   <div>
                     <h4 className="font-bold text-cocoa-900 text-sm">{p.name}</h4>
                     <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">In Stock: {p.stock}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="font-bold text-cocoa-900 text-sm">{p.sales}</p>
                   <p className="text-[10px] font-bold text-green-600">{p.trend}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-cocoa-900 rounded-[2.5rem] p-8 border border-transparent shadow-xl text-white relative overflow-hidden">
           <h3 className="font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
             <Star className="w-4 h-4 text-gold" />
             Active Sales Orders
           </h3>
           <div className="space-y-4 relative z-10">
             {displayOrders.map((d, i) => (
               <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
                 <div className="flex justify-between items-center mb-1">
                   <h4 className="font-bold text-sm group-hover:text-caramel transition-colors">{d.client}</h4>
                   <span className="text-xs font-bold text-caramel">{d.value}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">
                   <span>{d.product}</span>
                   <span className="px-2 py-0.5 bg-white/10 rounded-full text-white">{d.status}</span>
                 </div>
               </div>
             ))}
           </div>
           
           <button className="w-full mt-8 py-3 bg-white text-cocoa-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-caramel hover:text-white transition-all active:scale-95">
             View All Orders
           </button>

           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-caramel/20 rounded-full blur-[60px]"></div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 border border-cocoa-500/10 shadow-sm">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-cocoa-100">
           <h3 className="font-bold text-cocoa-900 uppercase tracking-widest text-sm">Indonesia Sales Targets</h3>
           <div className="flex items-center gap-4">
             <span className="text-[10px] font-bold text-cocoa-400 uppercase">Quarter 2 (2026)</span>
             <button className="text-xs font-bold text-caramel flex items-center gap-1">Modify Plan <ArrowRight className="w-3 h-3" /></button>
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { region: 'Jabodetabek', target: formatIDR(1200000000), actual: formatIDR(1350000000), p: 112 },
             { region: 'Jawa Timur', target: formatIDR(800000000), actual: formatIDR(640000000), p: 80 },
             { region: 'Sumatera', target: formatIDR(450000000), actual: formatIDR(380000000), p: 84 },
           ].map((r, i) => (
             <div key={i} className="p-6 bg-cream-50 rounded-2xl border border-cocoa-500/5">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <p className="text-[10px] font-bold text-cocoa-400 mb-1 uppercase tracking-widest">Region</p>
                    <h4 className="font-bold text-cocoa-900">{r.region}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-cocoa-400 mb-1 uppercase tracking-widest">Status</p>
                    <p className="text-xs font-bold text-caramel">{r.actual} / {r.target}</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-cocoa-200 rounded-full overflow-hidden">
                   <div 
                    className={cn("h-full rounded-full", r.p >= 100 ? "bg-green-500" : "bg-caramel")} 
                    style={{ width: `${Math.min(r.p, 100)}%` }}
                   ></div>
                </div>
                <p className="text-[10px] font-bold text-cocoa-500 mt-2 text-right">{r.p}% to Goal</p>
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
}

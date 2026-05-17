import { 
  DollarSign, 
  Users, 
  Target, 
  Briefcase,
  TrendingUp,
  TrendingDown,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import { KPIS } from '../constants/mockData';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';
import { formatIDR } from '../lib/formatters';

export default function DashboardHeader() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('odoo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const firstName = user?.username?.split('@')[0] || 'Aqila';
  const icons = {
    DollarSign,
    Users,
    Target,
    Briefcase
  };

  return (
    <div className="space-y-8 mb-8">
      <header className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-2xl font-bold text-cocoa-900 leading-tight">Welcome back, {firstName}</h1>
          <p className="text-sm text-cocoa-800/60 font-medium">Monitoring real-time production & sales performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-200">
            <RefreshCw className="w-3 h-3 animate-spin-slow" />
            Odoo Live
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIS.map((kpi, index) => {
          const Icon = icons[kpi.icon as keyof typeof icons];
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "p-5 rounded-3xl border transition-all flex flex-col justify-between",
                index === 3 
                  ? "bg-cocoa-900 text-white shadow-lg border-transparent" 
                  : "bg-white border-cocoa-500/10 shadow-sm"
              )}
            >
              <div className="flex justify-between items-start mb-6">
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest",
                  index === 3 ? "text-cocoa-500" : "text-cocoa-500"
                )}>{kpi.label}</span>
                <div className={cn(
                  "px-2 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1",
                  kpi.isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {kpi.isPositive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {kpi.trend}
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className={cn(
                  "text-2xl font-bold",
                  index === 3 ? "text-white" : "text-cocoa-900"
                )}>
                  {kpi.label.includes('Revenue') ? formatIDR(parseInt(kpi.value.replace(/[^0-9]/g, ''))) : kpi.value}
                </h3>
                <Icon className={cn(
                  "w-5 h-5 opacity-20",
                  index === 3 ? "text-caramel" : "text-cocoa-900"
                )} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

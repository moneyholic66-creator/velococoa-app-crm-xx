import { 
  BarChart3, 
  Users, 
  Briefcase, 
  PieChart, 
  Settings, 
  Bell, 
  CreditCard, 
  ShoppingBag, 
  LayoutDashboard,
  CircleDot
} from 'lucide-react';
import { cn } from '../lib/utils';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'crm', label: 'CRM', icon: CircleDot },
  { id: 'marketing', label: 'Marketing', icon: PieChart },
  { id: 'sales', label: 'Sales', icon: Briefcase },
  { id: 'accounting', label: 'Accounting', icon: CreditCard },
  { id: 'tasks', label: 'TASK', icon: Bell },
];

export default function Sidebar({ active = 'dashboard', setActive, onLogout }: { active: string, setActive: (id: string) => void, onLogout: () => void }) {
  return (
    <aside className="w-64 h-screen bg-[#3D2B1F] text-cocoa-100 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-caramel rounded-lg flex items-center justify-center font-bold text-white shadow-lg">
            VC
          </div>
          <div>
            <h1 className="font-sans font-bold text-lg text-white leading-tight">Velo Cocoa</h1>
            <p className="text-[9px] uppercase tracking-widest opacity-50 font-bold">Premium ERP</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group text-xs font-bold",
              active === item.id 
                ? "bg-white/10 text-white shadow-sm" 
                : "hover:bg-white/5 opacity-70 hover:opacity-100"
            )}
          >
            <item.icon className={cn(
              "w-4 h-4 transition-colors",
              active === item.id ? "text-caramel" : "group-hover:text-caramel"
            )} />
            <span className="uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="mb-4 p-3 bg-cocoa-800 rounded-xl">
          <div className="flex items-center justify-between mb-2 text-[9px] uppercase tracking-wider font-bold text-cocoa-500">
            <span>Odoo Status</span>
            <span className="flex h-1.5 w-1.5 rounded-full bg-green-400"></span>
          </div>
          <div className="text-[10px] space-y-1 text-white/60 font-medium">
            <p>• Syncing CRM (Live)</p>
            <p>• Accounting Synced 2m ago</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-wide opacity-50 hover:opacity-100 group mb-2" onClick={() => setActive('settings')}>
          <Settings className="w-4 h-4 group-hover:text-caramel" />
          <span>Settings</span>
        </button>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 transition-all text-xs font-bold uppercase tracking-wide text-red-400 group"
        >
          <LayoutDashboard className="w-4 h-4 rotate-180" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

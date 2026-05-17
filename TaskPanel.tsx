import React from 'react';
import { Bell, Clock, ChevronRight, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { TASKS as MOCK_TASKS } from '../constants/mockData';
import { cn } from '../lib/utils';
import { useOdooActivities } from '../hooks/useOdoo';

export default function TaskPanel({ onOpenTasks }: { onOpenTasks?: () => void }) {
  const { activities, loading } = useOdooActivities();
  const displayTasks = activities.length > 0 ? activities.slice(0, 3).map(act => ({
    id: act.id.toString(),
    title: act.summary || 'Follow up',
    client: act.res_name,
    priority: act.state === 'overdue' ? 'High' : 'Medium',
    countdown: act.date_deadline || 'Live'
  })) : MOCK_TASKS.slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-[#3D2B1F] text-white p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-caramel rounded-xl flex items-center justify-center shadow-lg shadow-caramel/20">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em]">Prioritas Tugas</h3>
        </div>
        <button className="text-white/20 hover:text-white transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 flex-1">
        {displayTasks.map((task) => (
          <div 
            key={task.id} 
            className="group block p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-3 relative z-10">
              <span className={cn(
                "text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-widest",
                task.priority === 'High' ? "bg-red-500/20 text-red-100" : 
                task.priority === 'Medium' ? "bg-orange-500/20 text-orange-100" :
                "bg-cocoa-500 text-white"
              )}>
                {task.priority}
              </span>
              <span className="text-[10px] font-bold text-cocoa-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {task.countdown}
              </span>
            </div>
            <h4 className="text-sm font-bold mb-1 group-hover:text-caramel transition-colors relative z-10">{task.title}</h4>
            <p className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest relative z-10">{task.client}</p>
            
            <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-cocoa-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            <div className="absolute left-[-10%] top-[-20%] w-24 h-24 bg-caramel/5 rounded-full blur-[30px]"></div>
          </div>
        ))}
      </div>

      <button onClick={onOpenTasks} className="w-full mt-8 py-4 bg-white text-cocoa-900 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-caramel hover:text-white transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2">
        <CheckCircle2 className="w-4 h-4" />
        Manajemen Tugas
      </button>
    </div>
  );
}

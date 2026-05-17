import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  User, 
  Phone, 
  ArrowUpRight,
  TrendingUp,
  FileText,
  Play,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TASKS, RECENT_ACTIVITIES } from '../constants/mockData';
import { cn } from '../lib/utils';
import { Task } from '../types';

import { useOdooActivities } from '../hooks/useOdoo';

export default function NotificationsPage() {
  const { activities: odooActivities, loading } = useOdooActivities();
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [showToast, setShowToast] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('odoo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (odooActivities.length > 0) {
      setTasks(odooActivities.map(act => ({
        id: act.id.toString(),
        title: act.summary || 'Follow up with customer',
        client: act.res_name,
        deadline: act.date_deadline,
        priority: act.state === 'overdue' ? 'High' : 'Medium',
        status: act.state === 'done' ? 'Completed' : (act.state === 'active' ? 'In Progress' : 'Pending'),
        assignedTo: act.user_id ? act.user_id[1] : 'Unknown',
        crmStage: 'Odoo Activity',
        notes: `Tugas untuk menghubungi ${act.res_name}. Harap siapkan materi presentasi terbaru.`,
        meetingSchedule: act.date_deadline ? `${act.date_deadline} 14:00 WIB` : 'Belum Dijadwalkan'
      } as any)));
    }
  }, [odooActivities]);

  const firstName = user?.username?.split('@')[0] || 'Aqila';

  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const progressTasks = tasks.filter(t => t.status === 'In Progress');
  const completedTasks = tasks.filter(t => t.status === 'Completed');

  const updateTaskStatus = (id: string, newStatus: Task['status']) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        if (newStatus === 'Completed') {
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
        }
        return { ...t, status: newStatus, completedAt: newStatus === 'Completed' ? new Date().toLocaleString() : undefined };
      }
      return t;
    }));
  };

  const productivityStats = [
    { label: 'Completed Today', val: '08', icon: CheckCircle, color: 'text-green-500' },
    { label: 'Pending Follow-ups', val: pendingTasks.length.toString(), icon: Clock, color: 'text-orange-500' },
    { label: 'Avg Response', val: '1.4h', icon: TrendingUp, color: 'text-caramel' },
  ];

  const weeklyProgress = [
    { day: 'Mon', count: 4 },
    { day: 'Tue', count: 7 },
    { day: 'Wed', count: 5 },
    { day: 'Thu', count: 8 },
    { day: 'Fri', count: 9 },
    { day: 'Sat', count: 3 },
    { day: 'Sun', count: 1 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-cocoa-900">Manajemen Tugas</h2>
          <p className="text-sm text-cocoa-500 font-medium">Alur kerja karyawan dan tindak lanjut CRM terintegrasi.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex -space-x-3">
             {['JD', 'AM', 'RN'].map((initials, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-cocoa-100 flex items-center justify-center text-[10px] font-bold text-cocoa-700 shadow-sm uppercase">
                  {initials}
                </div>
             ))}
             <div className="w-8 h-8 rounded-full border-2 border-white bg-caramel flex items-center justify-center text-[10px] font-bold text-white shadow-sm">+4</div>
           </div>
           <button className="px-6 py-2 bg-cocoa-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-caramel transition-all shadow-lg shadow-cocoa-900/20">
             Tugas Baru
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Productivity Analytics */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {productivityStats.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-cocoa-500/10 shadow-sm flex items-center gap-4">
              <div className={cn("p-4 rounded-2xl bg-cream-50", s.color)}>
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">{s.label}</p>
                <h4 className="text-2xl font-bold text-cocoa-900 leading-tight">{s.val}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly Mini Chart */}
        <div className="bg-cocoa-900 p-6 rounded-3xl shadow-cocoa-900/20 shadow-xl overflow-hidden relative">
          <div className="relative z-10">
            <p className="text-[9px] font-bold text-cocoa-500 uppercase tracking-widest mb-4">Weekly Wins</p>
            <div className="flex items-end justify-between gap-1 h-12">
              {weeklyProgress.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div 
                    style={{ height: `${(d.count / 10) * 100}%` }}
                    className="w-2 bg-caramel rounded-t-sm transition-all"
                  />
                  <span className="text-[7px] text-cocoa-700 font-bold uppercase">{d.day[0]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute right-0 top-0 w-20 h-20 bg-caramel/10 rounded-full blur-2xl"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Pending & In Progress Column */}
        <div className="xl:col-span-2 space-y-8">
          {/* Pending Tasks */}
          <div className="space-y-4">
            <h3 className="text-[11px] font-extrabold text-cocoa-500 uppercase tracking-widest flex items-center gap-2 px-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
              Pending Follow-Ups ({pendingTasks.length})
            </h3>
            {pendingTasks.map((task) => (
              <div key={task.id} onClick={() => setSelectedTask(task)} className="bg-white p-6 rounded-3xl border border-cocoa-500/10 shadow-sm group hover:shadow-md hover:border-caramel/30 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cocoa-50 flex items-center justify-center text-cocoa-900 font-bold group-hover:bg-caramel group-hover:text-white transition-colors">
                      {task.client[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-cocoa-900 text-sm leading-tight">{task.title}</h4>
                      <p className="text-xs text-cocoa-500 font-medium">Customer: <span className="text-caramel font-bold">{task.client}</span></p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[8px] font-extrabold px-2 py-1 rounded-full uppercase tracking-widest",
                    task.priority === 'High' ? "bg-red-50 text-red-500" : "bg-cocoa-50 text-cocoa-500"
                  )}>{task.priority}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-cocoa-400 uppercase tracking-tighter pt-4 border-t border-dashed border-cocoa-50">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {task.deadline}</span>
                  <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> CRM: {task.crmStage}</span>
                  <div className="flex-1"></div>
                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); updateTaskStatus(task.id, 'In Progress'); }}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center gap-1.5"
                    >
                      <Play className="w-3 h-3 fill-current" /> Start
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); updateTaskStatus(task.id, 'Completed'); }}
                      className="px-3 py-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3" /> Done
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* In Progress Tasks */}
          {progressTasks.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-[11px] font-extrabold text-blue-500 uppercase tracking-widest flex items-center gap-2 px-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-spin-slow"></div>
                Currently Handling ({progressTasks.length})
              </h3>
              {progressTasks.map((task) => (
                <div key={task.id} className="bg-blue-50/20 border-2 border-blue-500/20 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
                  <div className="relative z-10 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20">
                        {task.client[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-cocoa-900 text-lg leading-tight">{task.title}</h4>
                          <span className={cn(
                            "text-[8px] font-extrabold px-2 py-1 rounded-full uppercase tracking-widest",
                            task.priority === 'High' ? "bg-red-50 text-red-500" : "bg-blue-100 text-blue-600"
                          )}>{task.priority}</span>
                        </div>
                        <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mt-1">Status: Active Negotiation</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => updateTaskStatus(task.id, 'Completed')}
                      className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Finish Task
                    </button>
                  </div>
                  <div className="absolute right-[-10%] top-[-20%] w-40 h-40 bg-blue-500/5 rounded-full blur-[40px]"></div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Tasks Column */}
        <div className="space-y-4 flex flex-col">
          <h3 className="text-[11px] font-extrabold text-green-600 uppercase tracking-widest flex items-center gap-2 px-2">
            <CheckCircle className="w-3 h-3" />
            Archive: Completed ({completedTasks.length})
          </h3>
          <div className="flex-1 bg-white rounded-[2.5rem] p-6 border border-cocoa-500/10 space-y-4">
            {completedTasks.length > 0 ? (
              completedTasks.map((task) => (
                <motion.div 
                  key={task.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-green-50/30 border border-green-100 rounded-2xl flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <h5 className="font-bold text-cocoa-900 text-xs truncate">{task.title}</h5>
                    <p className="text-[9px] font-bold text-cocoa-400 uppercase mt-1">Done: {task.completedAt}</p>
                    <div className="mt-2 text-[9px] bg-white px-2 py-0.5 rounded border border-green-100 text-green-700 font-bold w-fit">
                      WIN: {task.crmStage} Update
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 flex flex-col items-center">
                <div className="w-12 h-12 bg-cocoa-50 rounded-full flex items-center justify-center text-cocoa-200 mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">No completed tasks</p>
                <p className="text-[9px] text-cocoa-300 font-medium">Archive your wins here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="absolute inset-0 bg-cocoa-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-cream-50 rounded-[2.5rem] shadow-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-cocoa-900 mb-2">{selectedTask.title}</h3>
              <p className="text-xs font-bold text-cocoa-500 uppercase tracking-widest mb-6">Tugas Follow-Up</p>
              
              <div className="space-y-4 mb-8">
                <div className="p-4 bg-white rounded-2xl border border-cocoa-500/10">
                  <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Hubungi</p>
                  <p className="font-bold text-cocoa-900 flex items-center gap-2"><User className="w-4 h-4 text-caramel"/> {selectedTask.client}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-cocoa-500/10">
                  <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Deadline</p>
                  <p className="font-bold text-red-600 flex items-center gap-2"><Clock className="w-4 h-4"/> {selectedTask.deadline}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-cocoa-500/10">
                  <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Jadwal Meeting</p>
                  <p className="font-bold text-blue-600 flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> {(selectedTask as any).meetingSchedule || 'Sesuai kesepakatan'}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-cocoa-500/10">
                  <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest mb-1">Instruksi Tugas</p>
                  <p className="text-sm font-medium text-cocoa-800">{(selectedTask as any).notes || `Menghubungi representatif dari ${selectedTask.client} untuk mendiskusikan penawaran kerja sama.`}</p>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button onClick={() => setSelectedTask(null)} className="px-6 py-3 font-bold text-cocoa-700 bg-white border border-cocoa-100 hover:bg-cocoa-50 rounded-xl transition-all">
                  Tutup
                </button>
                <button 
                  onClick={() => { updateTaskStatus(selectedTask.id, 'Completed'); setSelectedTask(null); }}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Mark as Done
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showToast && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] bg-cocoa-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold">Good job, {firstName}!</p>
              <p className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Task archived and Odoo data updated.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

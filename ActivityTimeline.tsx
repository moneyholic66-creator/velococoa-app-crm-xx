import { CheckCircle, FileText, Mail, Send, ArrowUpRight } from 'lucide-react';
import { RECENT_ACTIVITIES } from '../constants/mockData';

export default function ActivityTimeline() {
  const iconMap: Record<string, any> = {
    CheckCircle,
    FileText,
    Mail,
    Send
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-cocoa-500/10 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold text-cocoa-900 uppercase tracking-widest">Recent Activity</h3>
      </div>

      <div className="space-y-4">
        {RECENT_ACTIVITIES.map((activity) => (
          <div key={activity.id} className="flex gap-4 group">
            <div className="w-1 bg-caramel rounded-full opacity-40 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex-1">
              <p className="text-[11px] font-bold text-cocoa-900 leading-snug">{activity.text}</p>
              <p className="text-[9px] text-cocoa-500 mt-1 font-bold uppercase tracking-widest opacity-60">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

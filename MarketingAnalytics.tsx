import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart as RePieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { MARKETING_DATA, CHANNEL_DATA, SALES_TARGET_DATA } from '../constants/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#3D2B1F] border border-white/10 p-3 rounded-xl shadow-xl">
        <p className="text-[10px] font-bold text-coco-500 uppercase tracking-widest mb-1">{label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <span className="text-[10px] text-white/60 font-bold">{entry.name}:</span>
              <span className="text-[11px] text-white font-extrabold">
                {entry.name.includes('Revenue') || entry.name.includes('Target') 
                  ? `Rp ${(entry.value / 1000000).toFixed(0)} Jt` 
                  : entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function MarketingAnalytics() {
  const COLORS = ['#3D2B1F', '#C08261', '#D4AF37', '#8D7B68'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Lead Acquisition Bar Chart */}
      <div className="lg:col-span-12 xl:col-span-6 bg-white rounded-3xl p-6 shadow-sm border border-cocoa-500/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-cocoa-900 uppercase tracking-widest">Lead Acquisition</h3>
          <span className="text-[10px] font-bold text-cocoa-500 px-2 py-1 bg-cream-50 rounded-lg">Last 6 Months</span>
        </div>

        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MARKETING_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3D2B1F" opacity={0.05} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} 
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#3D2B1F', opacity: 0.05 }} />
              <Bar name="Leads" dataKey="leads" fill="#C08261" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar name="Conversions" dataKey="conv" fill="#3D2B1F" radius={[4, 4, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Sales Target Line Chart */}
      <div className="lg:col-span-12 xl:col-span-6 bg-white rounded-3xl p-6 shadow-sm border border-cocoa-500/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-cocoa-900 uppercase tracking-widest">Sales vs Target</h3>
          <span className="text-[10px] font-bold text-green-600 px-2 py-1 bg-green-50 rounded-lg">+12% vs Target</span>
        </div>

        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SALES_TARGET_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3D2B1F" opacity={0.05} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#8D7B68', fontSize: 10, fontWeight: 700 }} 
                tickFormatter={(val) => `${val / 1000000}M`}
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3D2B1F', strokeWidth: 1, strokeDasharray: '5 5', opacity: 0.2 }} />
              <Line name="Revenue" type="monotone" dataKey="revenue" stroke="#D2691E" strokeWidth={4} dot={{ fill: '#D2691E', strokeWidth: 2, r: 4 }} activeDot={{ r: 8, strokeWidth: 0 }} />
              <Line name="Target" type="monotone" dataKey="target" stroke="#8D7B68" strokeDasharray="5 5" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Channels Donut Chart */}
      <div className="lg:col-span-12 xl:col-span-4 bg-white rounded-3xl p-6 shadow-sm border border-cocoa-500/10 flex flex-col mx-auto w-full">
        <h3 className="text-sm font-bold text-cocoa-900 uppercase tracking-widest mb-6 text-center">Channels</h3>
        <div className="h-[140px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <RePieChart>
              <Pie
                data={CHANNEL_DATA}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                paddingAngle={5}
                dataKey="value"
              >
                {CHANNEL_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#3D2B1F', 
                  border: 'none', 
                  borderRadius: '12px', 
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }} 
              />
            </RePieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-lg font-bold text-cocoa-900">70%</span>
            <span className="text-[8px] text-cocoa-500 font-bold uppercase tracking-tighter">Goal</span>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-3 pb-2">
          {CHANNEL_DATA.map((item, idx) => (
            <div key={item.name} className="text-center bg-cream-50 rounded-xl py-2 border border-cocoa-500/5 hover:border-caramel/30 transition-all">
              <div className="text-sm font-bold text-cocoa-900">{((item.value / 1200) * 100).toFixed(0)}%</div>
              <div className="text-[8px] font-bold text-cocoa-500 uppercase tracking-widest">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

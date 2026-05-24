import React from 'react';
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
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area
} from 'recharts';

interface ChartProps {
  data: any[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950 border border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">{label}</p>
        <div className="space-y-1.5 font-sans">
          {payload.map((pld: any, idx: number) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pld.color }}></div>
              <p className="text-white text-sm font-black tracking-tight">
                {pld.value}% <span className="opacity-40 text-xs font-medium ml-1">Performance Index</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const PerformanceBarChart: React.FC<ChartProps> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
          dataKey="subject" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
          dy={15}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }} />
        <Bar 
          dataKey="averagePercentage" 
          fill="url(#barGradient)" 
          radius={[10, 10, 0, 0]} 
          barSize={45} 
          animationDuration={1500}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const TrendLineChart: React.FC<ChartProps> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
          dataKey="month" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
          dy={15}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone" 
          dataKey="average" 
          stroke="#4f46e5" 
          strokeWidth={4}
          fillOpacity={1}
          fill="url(#colorTrend)"
          dot={{ fill: '#4f46e5', stroke: '#fff', strokeWidth: 3, r: 6 }}
          activeDot={{ r: 8, strokeWidth: 0, fill: '#4f46e5' }}
          animationDuration={2000}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export const DistributionPieChart: React.FC<ChartProps> = ({ data }) => {
  const COLORS = ['#6366f1', '#f43f5e'];
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={100}
            paddingAngle={10}
            dataKey="value"
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={10} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              borderRadius: '20px', 
              border: 'none', 
              boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)',
              padding: '16px',
              backgroundColor: '#0f172a',
              color: '#fff'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

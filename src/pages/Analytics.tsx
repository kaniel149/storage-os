import { useState } from 'react';
import { BarChart3, TrendingUp, Calculator, FileText } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { performanceData, batterySystems } from '../data/mockData';

export default function Analytics() {
  const [period, setPeriod] = useState<'monthly' | 'quarterly'>('monthly');
  const [calcPower, setCalcPower] = useState(500);
  const [calcHours, setCalcHours] = useState(4);
  const [calcRate, setCalcRate] = useState(0.45);

  const totalSavings = performanceData.monthly.reduce((s, d) => s + d.savings, 0);
  const avgUtilization = Math.round(performanceData.siteComparison.reduce((s, d) => s + d.utilization, 0) / performanceData.siteComparison.length);
  const peakSavingsCalc = Math.round(calcPower * calcHours * calcRate * 22);

  const quarterly = [
    { quarter: 'Q3 2025', expected: performanceData.monthly.slice(0, 3).reduce((s, d) => s + d.expected, 0), actual: performanceData.monthly.slice(0, 3).reduce((s, d) => s + d.actual, 0), savings: performanceData.monthly.slice(0, 3).reduce((s, d) => s + d.savings, 0) },
    { quarter: 'Q4 2025', expected: performanceData.monthly.slice(3).reduce((s, d) => s + d.expected, 0), actual: performanceData.monthly.slice(3).reduce((s, d) => s + d.actual, 0), savings: performanceData.monthly.slice(3).reduce((s, d) => s + d.savings, 0) },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Performance Analytics</h2>
          <p className="text-sm text-slate-400 mt-1">Cross-site performance comparison and financial insights</p>
        </div>
        <div className="flex gap-2">
          {(['monthly', 'quarterly'] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${period === p ? 'bg-[#243049] text-white' : 'text-slate-400 hover:text-slate-200'}`}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Savings (6mo)', value: `₪${totalSavings.toLocaleString()}`, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
          { label: 'Avg Utilization', value: `${avgUtilization}%`, icon: BarChart3, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Active Systems', value: String(batterySystems.filter(b => b.status !== 'offline').length), icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Monthly Avg Savings', value: `₪${Math.round(totalSavings / 6).toLocaleString()}`, icon: Calculator, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map(c => (
          <div key={c.label} className="bg-[#111827] border border-[#243049] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{c.label}</span>
              <div className={`w-8 h-8 rounded-lg ${c.bg} flex items-center justify-center`}><c.icon className={`w-4 h-4 ${c.color}`} /></div>
            </div>
            <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        {/* Expected vs Actual */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Expected vs Actual Capacity (kWh)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={period === 'monthly' ? performanceData.monthly : quarterly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243049" />
              <XAxis dataKey={period === 'monthly' ? 'month' : 'quarter'} tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #243049', borderRadius: 8, color: '#e2e8f0' }} />
              <Legend />
              <Bar dataKey="expected" name="Expected" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actual" name="Actual" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Savings Trend */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Peak Shaving Savings (₪)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={period === 'monthly' ? performanceData.monthly : quarterly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243049" />
              <XAxis dataKey={period === 'monthly' ? 'month' : 'quarter'} tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #243049', borderRadius: 8, color: '#e2e8f0' }} formatter={(v: number | undefined) => [`₪${(v ?? 0).toLocaleString()}`, 'Savings']} />
              <Line type="monotone" dataKey="savings" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        {/* Site Comparison */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Cross-Site Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={performanceData.siteComparison}>
              <PolarGrid stroke="#243049" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <PolarRadiusAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="Utilization %" dataKey="utilization" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Savings Calculator */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Calculator className="w-4 h-4 text-amber-400" /> Peak Shaving Savings Calculator</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Peak Shaving Power (kW)</label>
              <input type="range" min={100} max={2000} step={50} value={calcPower} onChange={e => setCalcPower(Number(e.target.value))} className="w-full accent-green-500" />
              <p className="text-sm text-slate-300 text-right">{calcPower} kW</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Peak Hours / Day</label>
              <input type="range" min={1} max={8} step={0.5} value={calcHours} onChange={e => setCalcHours(Number(e.target.value))} className="w-full accent-green-500" />
              <p className="text-sm text-slate-300 text-right">{calcHours}h</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Peak Rate (₪/kWh)</label>
              <input type="range" min={0.2} max={1.0} step={0.05} value={calcRate} onChange={e => setCalcRate(Number(e.target.value))} className="w-full accent-green-500" />
              <p className="text-sm text-slate-300 text-right">₪{calcRate.toFixed(2)}</p>
            </div>
            <div className="bg-[#0a0e1a] rounded-lg p-4 text-center">
              <p className="text-xs text-slate-400 mb-1">Estimated Monthly Savings</p>
              <p className="text-3xl font-bold text-green-400">₪{peakSavingsCalc.toLocaleString()}</p>
              <p className="text-xs text-slate-500 mt-1">{calcPower} kW × {calcHours}h × ₪{calcRate.toFixed(2)} × 22 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reports */}
      <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-slate-400" /> Generated Reports</h3>
        <div className="space-y-2">
          {[
            { name: 'Monthly Performance Report — January 2026', date: '2026-02-01', type: 'PDF' },
            { name: 'Quarterly Summary — Q4 2025', date: '2026-01-05', type: 'PDF' },
            { name: 'Cross-Site Comparison — January 2026', date: '2026-02-01', type: 'Excel' },
            { name: 'Peak Shaving ROI Analysis — H2 2025', date: '2026-01-15', type: 'PDF' },
          ].map(r => (
            <div key={r.name} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-[#1a2235] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-300">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.date}</p>
                </div>
              </div>
              <span className="text-xs bg-[#243049] px-2 py-0.5 rounded text-slate-400">{r.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

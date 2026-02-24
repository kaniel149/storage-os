import { Shield, AlertTriangle, Clock, Users, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { slaData } from '../data/mockData';

export default function SLADashboard() {
  const avgCompliance = Math.round(slaData.reduce((s, d) => s + d.compliance, 0) / slaData.length);
  const totalBreaches = slaData.reduce((s, d) => s + d.breaches, 0);
  const contractors = [...new Set(slaData.map(s => s.contractorName))];

  const contractorPerformance = contractors.map(c => {
    const sites = slaData.filter(s => s.contractorName === c);
    return {
      name: c,
      avgCompliance: Math.round(sites.reduce((s, d) => s + d.compliance, 0) / sites.length),
      avgResponse: Math.round(sites.reduce((s, d) => s + d.avgResponseHours, 0) / sites.length),
      breaches: sites.reduce((s, d) => s + d.breaches, 0),
      sites: sites.length,
    };
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">SLA Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Service level agreement compliance and contractor performance</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Avg Compliance', value: `${avgCompliance}%`, icon: Shield, color: avgCompliance >= 95 ? 'text-green-400' : 'text-amber-400', bg: 'bg-green-500/10' },
          { label: 'Total Breaches', value: String(totalBreaches), icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
          { label: 'Contractors', value: String(contractors.length), icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Full Compliance', value: `${slaData.filter(s => s.compliance === 100).length}/${slaData.length}`, icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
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
        {/* Per-System Compliance */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Per-System SLA Compliance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={slaData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#243049" />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis type="category" dataKey="siteName" tick={{ fill: '#94a3b8', fontSize: 11 }} width={120} />
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #243049', borderRadius: 8, color: '#e2e8f0' }} />
              <Bar dataKey="compliance" radius={[0, 4, 4, 0]}>
                {slaData.map((entry, i) => (
                  <Cell key={i} fill={entry.compliance >= 95 ? '#22c55e' : entry.compliance >= 85 ? '#f59e0b' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Contractor Comparison */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Contractor Performance</h3>
          <div className="space-y-4">
            {contractorPerformance.map(c => (
              <div key={c.name} className="bg-[#0a0e1a] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">{c.name}</span>
                  <span className={`text-sm font-bold ${c.avgCompliance >= 95 ? 'text-green-400' : c.avgCompliance >= 85 ? 'text-amber-400' : 'text-red-400'}`}>{c.avgCompliance}%</span>
                </div>
                <div className="w-full h-2 bg-[#243049] rounded-full overflow-hidden mb-3">
                  <div className={`h-full rounded-full ${c.avgCompliance >= 95 ? 'bg-green-500' : c.avgCompliance >= 85 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${c.avgCompliance}%` }} />
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div><span className="text-slate-500">Sites</span><p className="text-slate-300 font-medium">{c.sites}</p></div>
                  <div><span className="text-slate-500">Avg Response</span><p className="text-slate-300 font-medium">{c.avgResponse}h</p></div>
                  <div><span className="text-slate-500">Breaches</span><p className={`font-medium ${c.breaches > 0 ? 'text-red-400' : 'text-green-400'}`}>{c.breaches}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Time to Resolution */}
      <div className="bg-[#111827] border border-[#243049] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#243049]">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2"><Clock className="w-4 h-4 text-slate-400" /> Time to Resolution Tracking</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#243049] text-xs text-slate-400 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-medium">Site</th>
                <th className="text-left px-3 py-3 font-medium">Contractor</th>
                <th className="text-center px-3 py-3 font-medium">SLA Response</th>
                <th className="text-center px-3 py-3 font-medium">Avg Response</th>
                <th className="text-center px-3 py-3 font-medium">Uptime</th>
                <th className="text-center px-3 py-3 font-medium">Breaches</th>
                <th className="text-center px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {slaData.map(s => (
                <tr key={s.id} className="border-b border-[#1a2235]">
                  <td className="px-5 py-3 font-medium text-white">{s.siteName}</td>
                  <td className="px-3 py-3 text-slate-300">{s.contractorName}</td>
                  <td className="px-3 py-3 text-center text-slate-300">{s.responseTimeHours}h</td>
                  <td className="px-3 py-3 text-center">
                    <span className={s.avgResponseHours > s.responseTimeHours ? 'text-red-400' : 'text-green-400'}>{s.avgResponseHours}h</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className={s.actualUptime >= s.uptimeGuarantee ? 'text-green-400' : 'text-red-400'}>{s.actualUptime}%</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className={s.breaches > 0 ? 'text-red-400 font-medium' : 'text-green-400'}>{s.breaches}</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    {s.compliance >= 95
                      ? <span className="px-2 py-0.5 rounded text-xs bg-green-500/20 text-green-400">Compliant</span>
                      : s.compliance >= 85
                        ? <span className="px-2 py-0.5 rounded text-xs bg-amber-500/20 text-amber-400">At Risk</span>
                        : <span className="px-2 py-0.5 rounded text-xs bg-red-500/20 text-red-400">Breached</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Thermometer, Zap, Activity, DollarSign, AlertTriangle, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { batterySystems, alerts, slaData } from '../data/mockData';
import SocGauge from '../components/SocGauge';

export default function SystemDetail() {
  const { id } = useParams();
  const system = batterySystems.find(b => b.id === id);
  if (!system) return <div className="text-white">System not found</div>;

  const systemAlerts = alerts.filter(a => a.batterySystemId === id);
  const sla = slaData.find(s => s.siteId === system.siteId);

  const statusColors: Record<string, string> = {
    charging: 'bg-cyan-500/20 text-cyan-400',
    discharging: 'bg-amber-500/20 text-amber-400',
    idle: 'bg-slate-500/20 text-slate-400',
    offline: 'bg-red-500/20 text-red-400',
  };

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{system.siteName}</h2>
          <p className="text-sm text-slate-400">{system.siteNameHe} · {system.vendor} {system.model} · {system.capacityKwh} kWh</p>
        </div>
        <span className={`px-3 py-1 rounded-lg text-sm font-medium ${statusColors[system.status]}`}>{system.status}</span>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* SoC Gauge */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4 flex flex-col items-center justify-center relative col-span-2 lg:col-span-1">
          <SocGauge value={system.soc} />
        </div>

        {/* SoH + Power + Temp */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><Activity className="w-3 h-3" /> State of Health</div>
            <p className="text-2xl font-bold text-white">{system.soh}%</p>
            <div className="w-full h-1.5 bg-[#243049] rounded-full mt-2 overflow-hidden">
              <div className={`h-full rounded-full ${system.soh > 95 ? 'bg-green-500' : system.soh > 90 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${system.soh}%` }} />
            </div>
          </div>
        </div>
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><Zap className="w-3 h-3" /> Power</div>
            <p className="text-2xl font-bold text-white">{Math.abs(system.powerKw)} <span className="text-sm text-slate-400">kW</span></p>
            <p className="text-xs text-slate-500 mt-1">{system.powerKw < 0 ? 'Charging' : system.powerKw > 0 ? 'Discharging' : 'Idle'} · Max {system.maxPowerKw} kW</p>
          </div>
        </div>
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><Thermometer className="w-3 h-3" /> Temperature</div>
            <p className={`text-2xl font-bold ${system.temperatureC > 35 ? 'text-red-400' : system.temperatureC > 30 ? 'text-amber-400' : 'text-white'}`}>{system.temperatureC}°C</p>
            <p className="text-xs text-slate-500 mt-1">Cycles: {system.cycleCount}</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        {/* Daily Cycles Chart */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Daily Charge / Discharge Cycles</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={system.dailyCycles}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243049" />
              <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `${v}:00`} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #243049', borderRadius: 8, color: '#e2e8f0' }} />
              <Legend />
              <Bar dataKey="chargeKw" name="Charge (kW)" fill="#06b6d4" radius={[2, 2, 0, 0]} />
              <Bar dataKey="dischargeKw" name="Discharge (kW)" fill="#f59e0b" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><DollarSign className="w-4 h-4 text-green-400" /> Peak Shaving Revenue</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Today', value: system.revenue.today },
              { label: 'This Week', value: system.revenue.week },
              { label: 'This Month', value: system.revenue.month },
            ].map(r => (
              <div key={r.label} className="bg-[#0a0e1a] rounded-lg p-3 text-center">
                <p className="text-xs text-slate-400 mb-1">{r.label}</p>
                <p className="text-lg font-bold text-green-400">₪{r.value.toLocaleString()}</p>
              </div>
            ))}
          </div>

          {/* SLA Status */}
          {sla && (
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Shield className="w-4 h-4 text-blue-400" /> SLA Status</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0a0e1a] rounded-lg p-3">
                  <p className="text-xs text-slate-400">Uptime</p>
                  <p className={`text-lg font-bold ${sla.actualUptime >= sla.uptimeGuarantee ? 'text-green-400' : 'text-red-400'}`}>{sla.actualUptime}%</p>
                  <p className="text-[10px] text-slate-500">Target: {sla.uptimeGuarantee}%</p>
                </div>
                <div className="bg-[#0a0e1a] rounded-lg p-3">
                  <p className="text-xs text-slate-400">Compliance</p>
                  <p className={`text-lg font-bold ${sla.compliance >= 95 ? 'text-green-400' : sla.compliance >= 85 ? 'text-amber-400' : 'text-red-400'}`}>{sla.compliance}%</p>
                  <p className="text-[10px] text-slate-500">{sla.breaches} breaches</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Alert History */}
      <div className="bg-[#111827] border border-[#243049] rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-400" /> Alert History</h3>
        {systemAlerts.length === 0 ? (
          <p className="text-sm text-slate-500">No alerts for this system</p>
        ) : (
          <div className="space-y-2">
            {systemAlerts.map(a => {
              const severityColors: Record<string, string> = { critical: 'border-red-500/30 bg-red-500/5', warning: 'border-amber-500/30 bg-amber-500/5', info: 'border-blue-500/30 bg-blue-500/5' };
              const dotColors: Record<string, string> = { critical: 'bg-red-500', warning: 'bg-amber-500', info: 'bg-blue-500' };
              return (
                <div key={a.id} className={`border rounded-lg p-3 ${severityColors[a.severity]}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-2 h-2 rounded-full ${dotColors[a.severity]}`} />
                    <span className="text-xs font-medium text-slate-300 uppercase">{a.severity}</span>
                    <span className="text-xs text-slate-500 ml-auto">{new Date(a.triggeredAt).toLocaleString('en-GB')}</span>
                  </div>
                  <p className="text-sm text-slate-300">{a.message}</p>
                  <div className="flex gap-4 mt-1 text-[10px] text-slate-500">
                    {a.acknowledgedAt && <span>Acknowledged: {new Date(a.acknowledgedAt).toLocaleTimeString('en-GB')}</span>}
                    {a.resolvedAt && <span>Resolved: {new Date(a.resolvedAt).toLocaleTimeString('en-GB')}</span>}
                    {!a.resolvedAt && <span className="text-amber-400">Open</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

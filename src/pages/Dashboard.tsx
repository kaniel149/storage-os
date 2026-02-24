import { Link } from 'react-router-dom';
import { Battery, Zap, AlertTriangle, Building2, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { batterySystems, alerts } from '../data/mockData';

function getSocColor(soc: number, status: string) {
  if (status === 'offline') return 'text-slate-500';
  if (soc > 80) return 'text-green-400';
  if (soc > 20) return 'text-amber-400';
  return 'text-red-400';
}

function getSocBg(soc: number, status: string) {
  if (status === 'offline') return 'bg-slate-500/10';
  if (soc > 80) return 'bg-green-500/10';
  if (soc > 20) return 'bg-amber-500/10';
  return 'bg-red-500/10';
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    charging: 'bg-cyan-500/20 text-cyan-400',
    discharging: 'bg-amber-500/20 text-amber-400',
    idle: 'bg-slate-500/20 text-slate-400',
    offline: 'bg-red-500/20 text-red-400',
  };
  return <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[status] || ''}`}>{status}</span>;
}

function PowerIcon({ status }: { status: string }) {
  if (status === 'charging') return <TrendingDown className="w-4 h-4 text-cyan-400" />;
  if (status === 'discharging') return <TrendingUp className="w-4 h-4 text-amber-400" />;
  return <Minus className="w-4 h-4 text-slate-500" />;
}

export default function Dashboard() {
  const totalCapacity = batterySystems.reduce((s, b) => s + b.capacityKwh, 0);
  const online = batterySystems.filter(b => b.status !== 'offline').length;
  const offline = batterySystems.length - online;
  const activeAlerts = alerts.filter(a => !a.resolvedAt).length;

  const cards = [
    { label: 'Total Sites', value: '8', icon: Building2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Total Capacity', value: `${(totalCapacity / 1000).toFixed(1)} MWh`, icon: Battery, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'Systems Online', value: `${online}/${batterySystems.length}`, sub: offline > 0 ? `${offline} offline` : 'All systems operational', icon: Zap, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'Active Alerts', value: String(activeAlerts), sub: alerts.filter(a => a.severity === 'critical' && !a.resolvedAt).length + ' critical', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Real-time overview of all battery energy storage systems</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map(c => (
          <div key={c.label} className="bg-[#111827] border border-[#243049] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{c.label}</span>
              <div className={`w-8 h-8 rounded-lg ${c.bg} flex items-center justify-center`}>
                <c.icon className={`w-4 h-4 ${c.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{c.value}</p>
            {c.sub && <p className="text-xs text-slate-500 mt-1">{c.sub}</p>}
          </div>
        ))}
      </div>

      {/* Battery Systems Table */}
      <div className="bg-[#111827] border border-[#243049] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#243049]">
          <h3 className="text-sm font-semibold text-white">Battery Systems</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#243049] text-xs text-slate-400 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-medium">Site</th>
                <th className="text-left px-3 py-3 font-medium">Vendor</th>
                <th className="text-center px-3 py-3 font-medium">SoC</th>
                <th className="text-center px-3 py-3 font-medium">SoH</th>
                <th className="text-center px-3 py-3 font-medium">Power</th>
                <th className="text-center px-3 py-3 font-medium">Temp</th>
                <th className="text-center px-3 py-3 font-medium">Status</th>
                <th className="text-right px-5 py-3 font-medium">Last Update</th>
              </tr>
            </thead>
            <tbody>
              {batterySystems.map(b => (
                <Link key={b.id} to={`/system/${b.id}`} className="contents">
                  <tr className="border-b border-[#1a2235] hover:bg-[#1a2235] transition-colors cursor-pointer">
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-white">{b.siteName}</p>
                        <p className="text-xs text-slate-500">{b.siteNameHe}</p>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-slate-300">{b.vendor} <span className="text-slate-500 text-xs">{b.model}</span></td>
                    <td className="px-3 py-3 text-center">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg ${getSocBg(b.soc, b.status)}`}>
                        <div className="w-12 h-1.5 bg-[#243049] rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${b.soc > 80 ? 'bg-green-500' : b.soc > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${b.soc}%` }} />
                        </div>
                        <span className={`text-xs font-semibold ${getSocColor(b.soc, b.status)}`}>{b.soc}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center text-slate-300">{b.soh}%</td>
                    <td className="px-3 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <PowerIcon status={b.status} />
                        <span className="text-slate-300">{Math.abs(b.powerKw)} kW</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className={b.temperatureC > 35 ? 'text-red-400' : b.temperatureC > 30 ? 'text-amber-400' : 'text-slate-300'}>
                        {b.temperatureC}°C
                      </span>
                    </td>
                    <td className="px-3 py-3 text-center"><StatusBadge status={b.status} /></td>
                    <td className="px-5 py-3 text-right text-xs text-slate-500">
                      {new Date(b.lastUpdate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                </Link>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

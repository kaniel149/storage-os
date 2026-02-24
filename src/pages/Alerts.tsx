import { useState } from 'react';
import { Bell, AlertTriangle, AlertCircle, Info, CheckCircle, Filter } from 'lucide-react';
import { alerts } from '../data/mockData';

const severityConfig = {
  critical: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  warning: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
};

const typeLabels: Record<string, string> = {
  offline: 'System Offline',
  soc_low: 'SoC Low',
  soh_degradation: 'SoH Degradation',
  temperature: 'Temperature Anomaly',
  comm_loss: 'Communication Loss',
};

export default function Alerts() {
  const [filter, setFilter] = useState<string>('all');
  const [showSettings, setShowSettings] = useState(false);

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter);
  const active = alerts.filter(a => !a.resolvedAt);
  const critical = active.filter(a => a.severity === 'critical');
  const warning = active.filter(a => a.severity === 'warning');

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Alerts</h2>
          <p className="text-sm text-slate-400 mt-1">{active.length} active alerts · {critical.length} critical</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)} className="flex items-center gap-2 px-4 py-2 bg-[#243049] rounded-lg text-sm text-slate-300 hover:bg-[#374968] transition-colors">
          <Bell className="w-4 h-4" /> Notification Settings
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Critical', count: critical.length, color: 'text-red-400', bg: 'bg-red-500/10' },
          { label: 'Warning', count: warning.length, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Info', count: active.filter(a => a.severity === 'info').length, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        ].map(c => (
          <div key={c.label} className="bg-[#111827] border border-[#243049] rounded-xl p-4 text-center cursor-pointer hover:bg-[#1a2235] transition-colors" onClick={() => setFilter(c.label.toLowerCase())}>
            <p className={`text-3xl font-bold ${c.color}`}>{c.count}</p>
            <p className="text-xs text-slate-400 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-4 h-4 text-slate-400" />
        {['all', 'critical', 'warning', 'info'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${filter === f ? 'bg-[#243049] text-white' : 'text-slate-400 hover:text-slate-200'}`}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        {filtered.map(a => {
          const config = severityConfig[a.severity];
          const Icon = config.icon;
          return (
            <div key={a.id} className={`bg-[#111827] border ${config.border} rounded-xl p-4`}>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Icon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-semibold uppercase ${config.color}`}>{a.severity}</span>
                    <span className="text-xs text-slate-500 bg-[#1a2235] px-2 py-0.5 rounded">{typeLabels[a.type]}</span>
                    {!a.resolvedAt && !a.acknowledgedAt && <span className="text-xs text-red-400 animate-pulse">● Unacknowledged</span>}
                    {a.acknowledgedAt && !a.resolvedAt && <span className="text-xs text-amber-400">Acknowledged</span>}
                    {a.resolvedAt && <span className="text-xs text-green-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Resolved</span>}
                  </div>
                  <p className="text-sm text-slate-200 mt-1">{a.message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                    <span>{a.siteName} · {a.systemInfo}</span>
                    <span>{new Date(a.triggeredAt).toLocaleString('en-GB')}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notification Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setShowSettings(false)}>
          <div className="bg-[#111827] border border-[#243049] rounded-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-white mb-4">Push Notification Settings</h3>
            <div className="space-y-4">
              {['WhatsApp', 'Telegram', 'Email'].map(ch => (
                <div key={ch} className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">{ch}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={ch !== 'Telegram'} className="sr-only peer" />
                    <div className="w-9 h-5 bg-[#243049] peer-checked:bg-green-500 rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
              ))}
              <div className="border-t border-[#243049] pt-4">
                <p className="text-xs text-slate-400 mb-2">Alert Channels by Severity</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-slate-300"><span>Critical</span><span className="text-xs text-slate-500">All channels + SMS</span></div>
                  <div className="flex items-center justify-between text-slate-300"><span>Warning</span><span className="text-xs text-slate-500">WhatsApp + Email</span></div>
                  <div className="flex items-center justify-between text-slate-300"><span>Info</span><span className="text-xs text-slate-500">Email only</span></div>
                </div>
              </div>
            </div>
            <button onClick={() => setShowSettings(false)} className="mt-6 w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">Save Settings</button>
          </div>
        </div>
      )}
    </div>
  );
}

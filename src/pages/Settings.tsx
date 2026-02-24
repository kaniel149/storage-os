import { useState } from 'react';
import { Settings as SettingsIcon, Bell, Users, Save } from 'lucide-react';

export default function Settings() {
  const [thresholds, setThresholds] = useState({
    socLow: 20, socCritical: 10, sohWarning: 90, sohCritical: 85,
    tempWarning: 35, tempCritical: 40, offlineMinutes: 30,
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Configure alerts, notifications, and user management</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Alert Thresholds */}
        <div className="bg-[#111827] border border-[#243049] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-amber-400" /> Alert Thresholds</h3>
          <div className="space-y-4">
            {[
              { label: 'SoC Low Warning (%)', key: 'socLow', min: 5, max: 50 },
              { label: 'SoC Critical (%)', key: 'socCritical', min: 1, max: 30 },
              { label: 'SoH Warning (%)', key: 'sohWarning', min: 80, max: 98 },
              { label: 'SoH Critical (%)', key: 'sohCritical', min: 70, max: 95 },
              { label: 'Temp Warning (°C)', key: 'tempWarning', min: 25, max: 45 },
              { label: 'Temp Critical (°C)', key: 'tempCritical', min: 30, max: 55 },
              { label: 'Offline Timeout (min)', key: 'offlineMinutes', min: 5, max: 120 },
            ].map(item => (
              <div key={item.key}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="text-white font-medium">{thresholds[item.key as keyof typeof thresholds]}</span>
                </div>
                <input type="range" min={item.min} max={item.max} value={thresholds[item.key as keyof typeof thresholds]}
                  onChange={e => setThresholds(prev => ({ ...prev, [item.key]: Number(e.target.value) }))}
                  className="w-full accent-green-500" />
              </div>
            ))}
            <button className="w-full mt-2 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <Save className="w-4 h-4" /> Save Thresholds
            </button>
          </div>
        </div>

        {/* Notification Channels */}
        <div className="space-y-6">
          <div className="bg-[#111827] border border-[#243049] rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><SettingsIcon className="w-4 h-4 text-blue-400" /> Notification Channels</h3>
            <div className="space-y-3">
              {[
                { name: 'WhatsApp', desc: 'Primary — business API connected', enabled: true, icon: '📱' },
                { name: 'Telegram', desc: 'Bot @StorageOSBot — channel linked', enabled: false, icon: '✈️' },
                { name: 'Email', desc: 'ops@doralurban.co.il', enabled: true, icon: '📧' },
                { name: 'SMS', desc: 'Critical alerts fallback', enabled: false, icon: '💬' },
              ].map(ch => (
                <div key={ch.name} className="flex items-center justify-between bg-[#0a0e1a] rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{ch.icon}</span>
                    <div>
                      <p className="text-sm text-white font-medium">{ch.name}</p>
                      <p className="text-xs text-slate-500">{ch.desc}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={ch.enabled} className="sr-only peer" />
                    <div className="w-9 h-5 bg-[#243049] peer-checked:bg-green-500 rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* User Management */}
          <div className="bg-[#111827] border border-[#243049] rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-cyan-400" /> User Management</h3>
            <div className="space-y-2">
              {[
                { name: 'Boti Cohen', role: 'Admin', email: 'boti@doralurban.co.il' },
                { name: 'Yael Levi', role: 'Operator', email: 'yael@doralurban.co.il' },
                { name: 'Oren Tal', role: 'Viewer', email: 'oren@doralurban.co.il' },
              ].map(u => (
                <div key={u.email} className="flex items-center justify-between bg-[#0a0e1a] rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#243049] flex items-center justify-center text-sm font-medium text-slate-300">
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm text-white">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${u.role === 'Admin' ? 'bg-purple-500/20 text-purple-400' : u.role === 'Operator' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'}`}>{u.role}</span>
                </div>
              ))}
              <button className="w-full mt-2 py-2 border border-dashed border-[#374968] text-slate-400 rounded-lg text-sm hover:border-slate-400 hover:text-slate-300 transition-colors">+ Add User</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

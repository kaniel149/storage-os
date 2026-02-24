import { Outlet, NavLink } from 'react-router-dom';
import { Battery, LayoutDashboard, Bell, Shield, BarChart3, Settings, Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { alerts } from '../data/mockData';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
  { to: '/sla', icon: Shield, label: 'SLA' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const activeAlerts = alerts.filter(a => !a.resolvedAt).length;

  return (
    <div className="min-h-screen flex bg-[#0a0e1a]">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#111827] border-r border-[#243049] transform transition-transform duration-200 lg:translate-x-0 lg:static lg:flex-shrink-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#243049]">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Storage OS</h1>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase">by Doral Urban</p>
          </div>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#243049] text-green-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a2235]'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.label === 'Alerts' && activeAlerts > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{activeAlerts}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#243049]">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-[#243049] flex items-center justify-center">
              <Battery className="w-4 h-4 text-green-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-300">8 Systems</p>
              <p className="text-[10px] text-slate-500">7 Online · 1 Offline</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="h-14 border-b border-[#243049] bg-[#111827]/80 backdrop-blur flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <button className="lg:hidden p-2 text-slate-400" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

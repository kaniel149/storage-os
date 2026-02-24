import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SystemDetail from './pages/SystemDetail';
import Alerts from './pages/Alerts';
import SLADashboard from './pages/SLADashboard';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="system/:id" element={<SystemDetail />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="sla" element={<SLADashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

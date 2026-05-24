import { useEffect, useState } from 'react';
import QuantumBackground from './animations/QuantumBackground';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import QuantumPanel from './pages/QuantumPanel';
import MapOptimizer from './components/MapOptimizer';
import { Api } from './services/api';

export default function App() {
  const [active, setActive] = useState('home');
  const [data, setData] = useState({ vehicles: [], points: [], traffic_zones: [] });
  useEffect(() => {
    Promise.allSettled([Api.vehicles(), Api.points(), Api.trafficZones()]).then(([v,p,t]) => {
      setData(prev => ({ ...prev, vehicles: v.value || [], points: p.value || [], traffic_zones: t.value || [] }));
    });
  }, []);
  return <main><QuantumBackground /><Sidebar active={active} setActive={setActive} /><div className="fixed right-4 top-4 z-50 rounded-full border border-cyan-300/30 bg-slate-950/70 px-4 py-2 text-sm text-cyan-200 backdrop-blur">Quantum Path Finder</div>{active === 'home' && <Landing setActive={setActive} />}{active === 'map' && <MapOptimizer data={data} setData={setData} />}{active === 'dashboard' && <Dashboard data={data} />}{active === 'quantum' && <QuantumPanel data={data} />}</main>;
}

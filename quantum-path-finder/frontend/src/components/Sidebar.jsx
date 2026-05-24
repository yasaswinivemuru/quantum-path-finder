import { FaChartLine, FaMapMarkedAlt, FaTruck, FaAtom } from 'react-icons/fa';

export default function Sidebar({ active, setActive }) {
  const items = [
    ['home', 'Home', FaAtom], ['map', 'Live Map', FaMapMarkedAlt], ['dashboard', 'Dashboard', FaChartLine], ['quantum', 'Quantum', FaTruck]
  ];
  return <aside className="fixed left-4 top-4 bottom-4 z-40 hidden w-64 flex-col rounded-3xl glass p-4 lg:flex"><div className="mb-8 text-2xl font-black neon-text">QPF</div>{items.map(([id, label, Icon]) => <button key={id} onClick={() => setActive(id)} className={`mb-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${active === id ? 'bg-cyan-400/20 text-cyan-200 shadow-neon' : 'hover:bg-white/10'}`}><Icon /> {label}</button>)}<div className="mt-auto rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10 p-4 text-sm text-fuchsia-100">Hybrid classical + QAOA optimizer enabled.</div></aside>;
}

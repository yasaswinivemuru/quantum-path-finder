import { motion } from 'framer-motion';
export default function MetricCard({ title, value, icon: Icon, tone = 'cyan' }) {
  return <motion.div whileHover={{ y: -6, scale: 1.02 }} className="glass rounded-3xl p-5"><div className="flex items-center justify-between"><div><p className="text-sm text-slate-300">{title}</p><h3 className="mt-2 text-3xl font-black text-white">{value}</h3></div>{Icon && <Icon className={`text-3xl text-${tone}-300`} />}</div></motion.div>;
}

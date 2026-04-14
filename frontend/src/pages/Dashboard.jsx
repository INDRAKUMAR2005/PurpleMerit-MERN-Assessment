import React, { useEffect, useState } from 'react';
import { useAuthStore, api } from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { Users, ShieldAlert, Activity, CheckCircle, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, admins: 0 });

  useEffect(() => {
    if (user.role === 'Admin' || user.role === 'Manager') {
      const fetchStats = async () => {
        try {
          const res = await api.get('/users?limit=1000');
          const users = res.data.users;
          setStats({
            total: users.length,
            active: users.filter((u) => u.status === 'active').length,
            inactive: users.filter((u) => u.status === 'inactive').length,
            admins: users.filter((u) => u.role === 'Admin').length,
          });
        } catch (error) {
          console.error(error);
        }
      };
      fetchStats();
    }
  }, [user.role]);

  const StatCard = ({ title, value, icon, color, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 flex items-center justify-between group hover:border-white/20 transition-all"
    >
      <div>
        <p className="text-white/50 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white">{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${color}-500/10 text-${color}-400 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </motion.div>
  );

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, {user.name}</h1>
        <p className="text-white/50 mt-1">Here's what's happening with your platform today.</p>
      </div>

      {(user.role === 'Admin' || user.role === 'Manager') ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Users" value={stats.total} icon={<Users size={24} />} color="blue" delay={0.1} />
          <StatCard title="Active Accounts" value={stats.active} icon={<CheckCircle size={24} />} color="green" delay={0.2} />
          <StatCard title="Administrators" value={stats.admins} icon={<ShieldAlert size={24} />} color="purple" delay={0.3} />
          <StatCard title="Inactive/Suspended" value={stats.inactive} icon={<Activity size={24} />} color="red" delay={0.4} />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 text-primary mb-6">
            <BarChart3 size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">User Dashboard</h2>
          <p className="text-white/60 max-w-lg mx-auto">
            You are logged in as a standard user. You can manage your profile settings 
            from the navigation menu. To access platform statistics, you need Manager or Admin privileges.
          </p>
        </motion.div>
      )}
    </div>
  );
}

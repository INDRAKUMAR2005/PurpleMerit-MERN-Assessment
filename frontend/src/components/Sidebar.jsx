import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { LayoutDashboard, Users, UserCircle, LogOut, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const { user, logout } = useAuthStore();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Users', path: '/users', icon: <Users size={20} />, restrict: ['Admin', 'Manager'] },
    { name: 'Profile', path: '/profile', icon: <UserCircle size={20} /> },
  ];

  return (
    <div className="w-64 h-screen border-r border-white/5 bg-card flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold shadow-lg">
          <Shield size={20} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Purple Merit</h2>
          <span className="text-[10px] uppercase tracking-wider text-primary font-semibold py-0.5 px-2 bg-primary/10 rounded-full">{user?.role}</span>
        </div>
      </div>

      <div className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto">
        {navItems.map((item) => {
          if (item.restrict && !item.restrict.includes(user?.role)) return null;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/20 text-white shadow-[inset_2px_0_0_0_#10B981]'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 mb-4">
          <p className="text-sm font-medium text-white truncate">{user?.name}</p>
          <p className="text-xs text-white/50 truncate mb-3">{user?.email}</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${user?.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-xs text-white/60 capitalize">{user?.status}</span>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors font-medium border border-transparent hover:border-red-500/20"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

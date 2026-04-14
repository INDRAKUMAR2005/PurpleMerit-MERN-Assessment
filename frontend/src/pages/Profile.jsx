import React, { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { UserCircle, Shield, Check, Mail } from 'lucide-react';

export default function Profile() {
  const { user, updateProfile } = useAuthStore();
  const [formData, setFormData] = useState({ name: user.name, password: '', confirmPassword: '' });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (formData.password && formData.password !== formData.confirmPassword) {
      return setStatus({ type: 'error', message: 'Passwords do not match' });
    }

    try {
      await updateProfile({ name: formData.name, password: formData.password || undefined });
      setStatus({ type: 'success', message: 'Profile updated successfully' });
      setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
      
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to update profile' });
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">Security & Profile</h1>
        <p className="text-white/50 mt-1">Manage your personal settings and password.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <span className="text-4xl font-bold text-white tracking-widest">{user.name.substring(0,2).toUpperCase()}</span>
            </div>
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <div className="flex items-center justify-center gap-2 mt-2 text-white/50">
              <Mail size={14} />
              <span className="text-sm">{user.email}</span>
            </div>
            
            <div className="w-full mt-6 pt-6 border-t border-white/10 space-y-3 text-left">
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Shield size={16} />
                  <span>Access Role</span>
                </div>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{user.role}</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <UserCircle size={16} />
                  <span>Status</span>
                </div>
                <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md capitalize">{user.status}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="md:col-span-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} delay={0.1} className="glass-card p-8">
            <h3 className="text-xl font-semibold text-white border-b border-white/10 pb-4 mb-6">Update Details</h3>
            
            {status.message && (
              <div className={`p-4 rounded-xl mb-6 flex items-center gap-3 text-sm font-medium ${status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {status.type === 'success' ? <Check size={18} /> : null}
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Display Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
              </div>

              <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-medium text-white/50 mb-4 uppercase tracking-wider">Change Password</h4>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">New Password (optional)</label>
                    <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Enter new password" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Confirm New Password</label>
                    <input type="password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Confirm your new password" />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-medium rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">
                  Save Preferences
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

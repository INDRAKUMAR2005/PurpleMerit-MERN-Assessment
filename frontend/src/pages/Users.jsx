import React, { useState, useEffect } from 'react';
import { api, useAuthStore } from '../store/useAuthStore';
import { Edit2, Trash2, UserPlus, Search, X, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Users() {
  const { user: currentUser } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'User', status: 'active', password: '' });

  const fetchUsers = async () => {
    try {
      const { data } = await api.get(`/users?search=${search}`);
      setUsers(data.users);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await api.put(`/users/${editingUser._id}`, formData);
      } else {
        await api.post('/users', formData);
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving user');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (error) {
        alert(error.response?.data?.message || 'Error deleting user');
      }
    }
  };

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, role: user.role, status: user.status, password: '' });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', role: 'User', status: 'active', password: '' });
    }
    setIsModalOpen(true);
  };

  const canEdit = (targetUser) => {
    if (currentUser.role === 'Admin') return true;
    if (currentUser.role === 'Manager' && targetUser.role !== 'Admin') return true;
    return false;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Directory</h1>
          <p className="text-white/50 mt-1">Manage platform access and privileges.</p>
        </div>
        
        {currentUser.role === 'Admin' && (
          <button
            onClick={() => openModal()}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            <UserPlus size={18} />
            <span>New Member</span>
          </button>
        )}
      </div>

      <div className="glass-card mb-6 p-2 flex items-center">
        <div className="pl-4 text-white/40">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-white/30 px-4 py-2 outline-none"
        />
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-10 flex justify-center text-primary"><Loader className="animate-spin" size={32} /></div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-white/50 text-sm">
                <th className="px-6 py-4 font-medium">Member Info</th>
                <th className="px-6 py-4 font-medium">Role Privilege</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-white/50 text-xs">{user.email}</p>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`px-2.5 py-1 text-xs rounded-lg font-medium tracking-wide ${
                        user.role === 'Admin' ? 'bg-emerald-500/10 text-emerald-400' :
                        user.role === 'Manager' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-white/10 text-white/70'
                     }`}>
                        {user.role}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2">
                       <span className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></span>
                       <span className="text-white/70 text-sm capitalize">{user.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 flex justify-end gap-3 text-white/50">
                    {canEdit(user) && (
                      <button onClick={() => openModal(user)} className="hover:text-white transition-colors p-1" title="Edit">
                        <Edit2 size={16} />
                      </button>
                    )}
                    {currentUser.role === 'Admin' && user._id !== currentUser._id && (
                      <button onClick={() => handleDelete(user._id)} className="hover:text-red-400 transition-colors p-1" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-white/50">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card w-full max-w-md relative z-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">{editingUser ? 'Edit Member' : 'New Member'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs text-white/50 mb-1">Full Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Email Address</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary" />
                </div>
                {currentUser.role === 'Admin' && (
                  <div>
                    <label className="block text-xs text-white/50 mb-1">Role</label>
                    <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-card border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary [&>option]:bg-card [&>option]:text-white appearance-none">
                      <option value="User">Standard User</option>
                      <option value="Manager">Manager</option>
                      <option value="Admin">Administrator</option>
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-xs text-white/50 mb-1">Account Status</label>
                  <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-card border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary [&>option]:bg-card [&>option]:text-white py-2">
                    <option value="active">Active</option>
                    <option value="inactive">Suspended / Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">{editingUser ? 'New Password (leave empty to keep current)' : 'Password'}</label>
                  <input type="password" required={!editingUser} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary" />
                </div>
                
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium">
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { api, useAuthStore } from '../store/useAuthStore';
import { Edit2, Trash2, UserPlus, Search, X, Loader, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Users() {
  const { user: currentUser } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'User', status: 'active', password: '' });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/users?search=${search}&role=${roleFilter}&status=${statusFilter}&page=${page}&limit=10`);
      setUsers(data.users);
      setTotalPages(data.pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter, statusFilter, page]);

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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="glass-card flex-1 min-w-[300px] p-2 flex items-center">
          <div className="pl-4 text-white/40">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-white/30 px-4 py-2 outline-none"
          />
        </div>

        <div className="glass-card p-2 flex items-center gap-2">
          <select 
            value={roleFilter} 
            onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
            className="bg-card border-none text-white text-sm focus:ring-0 rounded-lg outline-none [&>option]:bg-card"
          >
            <option value="">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="User">User</option>
          </select>
        </div>

        <div className="glass-card p-2 flex items-center gap-2">
          <select 
            value={statusFilter} 
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="bg-card border-none text-white text-sm focus:ring-0 rounded-lg outline-none [&>option]:bg-card"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-10 flex justify-center text-primary"><Loader className="animate-spin" size={32} /></div>
        ) : (
          <>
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
                      <button onClick={() => openModal(user)} className="hover:text-white transition-colors p-1" title={canEdit(user) ? "Edit / Details" : "View Details"}>
                        {canEdit(user) ? <Edit2 size={16} /> : <Info size={16} />}
                      </button>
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

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-white/5 flex justify-between items-center text-sm text-white/50">
                <span>Page {page} of {totalPages}</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-1.5 hover:bg-white/5 rounded-lg disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="p-1.5 hover:bg-white/5 rounded-lg disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}
          </>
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
              className="glass-card w-full max-w-lg relative z-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">
                  {editingUser ? (canEdit(editingUser) ? 'Update Member Profile' : 'Member Details') : 'Register New Member'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              
              <div className="max-h-[80vh] overflow-y-auto">
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs text-white/50 mb-1 uppercase tracking-wider font-semibold">Full Name</label>
                      <input type="text" required disabled={!canEdit(editingUser)} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary disabled:opacity-60" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs text-white/50 mb-1 uppercase tracking-wider font-semibold">Email Address</label>
                      <input type="email" required disabled={!canEdit(editingUser)} value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary disabled:opacity-60" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/50 mb-1 uppercase tracking-wider font-semibold">Role Privilege</label>
                      <select disabled={currentUser.role !== 'Admin'} value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary [&>option]:bg-card [&>option]:text-white appearance-none disabled:opacity-60">
                        <option value="User">Standard User</option>
                        <option value="Manager">Manager</option>
                        <option value="Admin">Administrator</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 mb-1 uppercase tracking-wider font-semibold">Account Status</label>
                      <select disabled={!canEdit(editingUser)} value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary [&>option]:bg-card [&>option]:text-white appearance-none disabled:opacity-60">
                        <option value="active">Active Access</option>
                        <option value="inactive">Suspended / Restricted</option>
                      </select>
                    </div>
                  </div>

                  {canEdit(editingUser) && (
                    <div>
                      <label className="block text-xs text-white/50 mb-1 uppercase tracking-wider font-semibold">{editingUser ? 'Security: Reset Password (leave blank to maintain current)' : 'Initial Security Password'}</label>
                      <input type="password" required={!editingUser} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" 
                        placeholder={editingUser ? "••••••••" : "Min 8 characters"} />
                    </div>
                  )}

                  {editingUser && (
                    <div className="p-4 bg-white/[0.03] border border-white/5 rounded-xl space-y-3">
                      <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest border-b border-white/5 pb-2">Audit Logs</h4>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="text-white/30 mb-0.5">Created On</p>
                          <p className="text-white/70">{formatDate(editingUser.createdAt)}</p>
                          <p className="text-primary/70 mt-1 italic">By: {editingUser.createdBy?.name || 'System'}</p>
                        </div>
                        <div>
                          <p className="text-white/30 mb-0.5">Last Updated</p>
                          <p className="text-white/70">{formatDate(editingUser.updatedAt)}</p>
                          <p className="text-primary/70 mt-1 italic">By: {editingUser.updatedBy?.name || 'System'}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="pt-4 flex gap-3">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors">
                      {canEdit(editingUser) ? 'Cancel' : 'Close View'}
                    </button>
                    {canEdit(editingUser) && (
                      <button type="submit" className="flex-1 px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl transition-colors font-bold tracking-wide shadow-lg shadow-primary/20">
                        {editingUser ? 'Commit Updates' : 'Provision User'}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

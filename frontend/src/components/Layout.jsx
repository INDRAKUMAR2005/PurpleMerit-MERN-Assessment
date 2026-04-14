import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuthStore } from '../store/useAuthStore';

export default function Layout() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-dark">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden overflow-y-auto relative bg-[#0F101A]">
        {/* Soft background ambient gradient */}
        <div className="absolute top-[-20%] left-[20%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="min-h-full p-8 relative z-10 w-full max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

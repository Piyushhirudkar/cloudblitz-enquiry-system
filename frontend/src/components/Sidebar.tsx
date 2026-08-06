import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, PlusCircle, BookOpen } from 'lucide-react';

interface SidebarProps {
  onOpenAddEnquiry: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenAddEnquiry }) => {
  const { user } = useAuth();

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 hidden md:flex flex-col p-4 shrink-0 min-h-[calc(100vh-65px)]">
      <div className="mb-6">
        <button
          onClick={onOpenAddEnquiry}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-2.5 px-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <PlusCircle className="w-5 h-5" />
          <span>New Enquiry</span>
        </button>
      </div>

      <nav className="space-y-1 flex-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
              isActive
                ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400 font-semibold'
                : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
            }`
          }
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Dashboard</span>
        </NavLink>

        {user?.role === 'admin' && (
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                isActive
                  ? 'bg-purple-600/20 border border-purple-500/30 text-purple-400 font-semibold'
                  : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
              }`
            }
          >
            <Users className="w-4 h-4" />
            <span>User Management</span>
          </NavLink>
        )}

        <a
          href="/api/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 transition-all mt-4 border-t border-slate-800/80 pt-4"
        >
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>API Documentation</span>
        </a>
      </nav>

      <div className="pt-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        CloudBlitz CRM v1.0.0
      </div>
    </aside>
  );
};

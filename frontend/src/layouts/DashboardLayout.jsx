import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, HeartPulse, Pill, 
  ShieldAlert, CheckSquare, FileText, Settings, 
  LogOut, Menu, X, Bell, Moon, Sun, Globe 
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard/vet', end: true, icon: LayoutDashboard },
    { name: 'Patients', path: '/dashboard/vet/patients', end: false, icon: HeartPulse },
    { name: 'Medicine Tracker', path: '/dashboard/vet/medicine', end: false, icon: Pill },
    { name: 'Disease Alerts', path: '/dashboard/vet/alerts', end: false, icon: ShieldAlert },
    { name: 'Risk Assessments', path: '/dashboard/vet/risk', end: false, icon: CheckSquare },
    { name: 'Reports', path: '/dashboard/vet/reports', end: false, icon: FileText },
    { name: 'Settings', path: '/dashboard/vet/settings', end: false, icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-surface border-r border-borderLight flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-borderLight">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-8 w-8 text-brandBlue-600" />
            <span className="text-xl font-bold tracking-tight text-textMain">Vet Portal</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-textMuted hover:text-textMain">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `
                flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all
                ${isActive 
                  ? 'bg-brandBlue-50 text-brandBlue-700 dark:bg-brandBlue-900/30 dark:text-brandBlue-400' 
                  : 'text-textMuted hover:bg-gray-100 hover:text-textMain dark:hover:bg-gray-800'
                }
              `}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="border-t border-borderLight p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center px-4 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-borderLight bg-surface px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-textMuted hover:text-textMain p-2"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex flex-1 items-center justify-end space-x-4">
            <button onClick={toggleTheme} className="p-2 text-textMuted hover:text-textMain rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <div className="relative">
              <button className="p-2 text-textMuted hover:text-textMain rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-surface" />
              </button>
            </div>
            <div className="h-8 w-8 rounded-full bg-brandBlue-100 dark:bg-brandBlue-900/50 flex items-center justify-center border border-brandBlue-200 dark:border-brandBlue-800">
              <span className="text-sm font-bold text-brandBlue-700 dark:text-brandBlue-400">
                {user?.name?.charAt(0) || 'V'}
              </span>
            </div>
          </div>
        </header>

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

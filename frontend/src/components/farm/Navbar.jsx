import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MdMenu, MdSearch, MdNotifications, MdDarkMode, MdLightMode,
  MdPerson, MdLogout,
} from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { mockNotifications } from '../../data/mockData';
import toast from 'react-hot-toast';

const pageTitles = {
  '/dashboard/farmer': { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your farm overview.' },
  '/dashboard/farmer/risk': { title: 'Risk Assessment', subtitle: 'Evaluate and track farm biosecurity.' },
  '/dashboard/farmer/antibiotics': { title: 'Antibiotic Monitoring', subtitle: 'Track medicine usage and compliance.' },
  '/dashboard/farmer/chatbot': { title: 'AI Chatbot', subtitle: 'Ask anything about livestock and farming.' },
  '/dashboard/farmer/notifications': { title: 'Notifications', subtitle: 'Stay updated with alerts and reminders.' },
  '/dashboard/farmer/profile': { title: 'Profile', subtitle: 'Manage your farm and account details.' },
};

const FarmerNavbar = ({ sidebarOpen, onToggleSidebar, onMobileMenuOpen }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isDark = theme === 'dark';
  const unreadCount = mockNotifications.filter((n) => !n.is_read).length;
  const pageInfo = pageTitles[location.pathname] || { title: 'Farm Portal', subtitle: '' };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 md:px-6 lg:px-8 py-3 flex items-center gap-4">
      {/* Mobile menu + Desktop sidebar toggle */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
      >
        <MdMenu className="text-xl" />
      </button>
      <button
        onClick={onToggleSidebar}
        className="hidden lg:flex p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
      >
        <MdMenu className="text-xl" />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h2 className="text-base md:text-lg font-bold text-gray-800 dark:text-gray-100 truncate">
          {pageInfo.title}
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block truncate">
          {pageInfo.subtitle}
        </p>
      </div>

      {/* Search */}
      <div className={`hidden md:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 transition-all duration-300 ${searchOpen ? 'w-64' : 'w-44'}`}>
        <MdSearch className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          onFocus={() => setSearchOpen(true)}
          onBlur={() => setSearchOpen(false)}
          className="bg-transparent text-sm text-gray-600 dark:text-gray-300 placeholder-gray-400 outline-none w-full"
        />
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={toggleTheme}
        className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-yellow-400 transition-all duration-200"
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? <MdLightMode className="text-xl" /> : <MdDarkMode className="text-xl" />}
      </button>

      {/* Notifications bell */}
      <button
        onClick={() => navigate('/dashboard/farmer/notifications')}
        className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
      >
        <MdNotifications className="text-xl" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Profile dropdown */}
      <div className="relative">
        <button
          onClick={() => setProfileOpen((prev) => !prev)}
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0) || 'F'}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 leading-tight">
              {user?.name?.split(' ')[0] || 'Farmer'}
            </p>
            <p className="text-[10px] text-gray-400 leading-tight">Farmer</p>
          </div>
        </button>

        {/* Dropdown */}
        {profileOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 z-20 overflow-hidden animate-fade-in">
              <div className="p-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <div className="p-2">
                <button
                  onClick={() => { navigate('/dashboard/farmer/profile'); setProfileOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <MdPerson /> My Profile
                </button>
                <button
                  onClick={() => { handleLogout(); setProfileOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <MdLogout /> Logout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default FarmerNavbar;

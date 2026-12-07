import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  MdDashboard, MdShield, MdMedication, MdSmartToy,
  MdNotifications, MdPerson, MdLogout, MdAgriculture,
  MdClose,
} from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/dashboard/farmer',              label: 'Dashboard',            icon: MdDashboard },
  { to: '/dashboard/farmer/risk',         label: 'Risk Assessment',      icon: MdShield },
  { to: '/dashboard/farmer/antibiotics',  label: 'Antibiotic Monitor',   icon: MdMedication },
  { to: '/dashboard/farmer/chatbot',      label: 'AI Chatbot',           icon: MdSmartToy },
  { to: '/dashboard/farmer/notifications',label: 'Notifications',        icon: MdNotifications },
  { to: '/dashboard/farmer/profile',      label: 'Profile',              icon: MdPerson },
];

const FarmerSidebar = ({ isOpen, mobileOpen, onMobileClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
          <MdAgriculture className="text-white text-2xl" />
        </div>
        {isOpen && (
          <div className="overflow-hidden">
            <h1 className="text-white font-bold text-base leading-tight">FarmPortal</h1>
            <p className="text-green-200 text-xs">Biosecurity & Management</p>
          </div>
        )}
        {/* Mobile close */}
        <button
          onClick={onMobileClose}
          className="ml-auto lg:hidden text-white/70 hover:text-white"
        >
          <MdClose className="text-xl" />
        </button>
      </div>

      {/* User Info */}
      {isOpen && (
        <div className="px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-300 to-emerald-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              {user?.name?.charAt(0) || 'F'}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-semibold truncate">{user?.name || 'Farmer'}</p>
              <p className="text-green-300 text-xs truncate">{user?.farm_name || 'My Farm'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard/farmer'}
            onClick={onMobileClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`
            }
          >
            <Icon className="text-xl flex-shrink-0" />
            {isOpen && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6 border-t border-white/10 pt-4">
        <button
          onClick={handleLogout}
          className="sidebar-link sidebar-link-inactive w-full hover:bg-red-500/20 hover:text-red-300"
        >
          <MdLogout className="text-xl flex-shrink-0" />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-full z-40 transition-all duration-300 shadow-2xl ${
          isOpen ? 'w-64' : 'w-20'
        }`}
        style={{ background: 'linear-gradient(160deg, #052e16 0%, #166534 60%, #15803d 100%)' }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-72 z-40 flex flex-col transition-transform duration-300 shadow-2xl ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'linear-gradient(160deg, #052e16 0%, #166534 60%, #15803d 100%)' }}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default FarmerSidebar;

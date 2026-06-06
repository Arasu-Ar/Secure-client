import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiOutlineViewGrid,
  HiOutlineCube,
  HiOutlineBriefcase,
  HiOutlinePhotograph,
  HiOutlineCalendar,
  HiOutlineChatAlt2,
  HiOutlineQuestionMarkCircle,
  HiOutlineCog,
  HiOutlineLogout,
  HiMenu,
  HiX,
} from 'react-icons/hi';
import { HiShieldCheck } from 'react-icons/hi2';
import { useSettings } from '../../context/SettingsContext';

const sidebarLinks = [
  { path: '/admin', label: 'Dashboard', icon: HiOutlineViewGrid, end: true },
  { path: '/admin/products', label: 'Products', icon: HiOutlineCube },
  { path: '/admin/services', label: 'Services', icon: HiOutlineBriefcase },
  { path: '/admin/works', label: 'Recent Works', icon: HiOutlinePhotograph },
  { path: '/admin/appointments', label: 'Appointments', icon: HiOutlineCalendar },
  { path: '/admin/feedbacks', label: 'Feedbacks', icon: HiOutlineChatAlt2 },
  { path: '/admin/faqs', label: 'FAQs', icon: HiOutlineQuestionMarkCircle },
  { path: '/admin/settings', label: 'Settings', icon: HiOutlineCog },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 px-5 h-16 border-b border-gray-100">
            {settings.logo ? (
              <img src={settings.logo} alt={settings.companyName || 'Admin'} className="h-8 w-auto object-contain" />
            ) : (
              <HiShieldCheck className="w-7 h-7 text-secondary" />
            )}
            <span className="font-bold text-primary truncate max-w-[120px]">
              {settings.companyName ? settings.companyName.split(' ')[0] : 'SecureTech'}
            </span>
            <span className="font-light text-primary">Admin</span>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map(({ path, label, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-base
                  ${isActive
                    ? 'bg-secondary/10 text-secondary'
                    : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-danger transition-base"
            >
              <HiOutlineLogout className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-base"
          >
            <HiMenu className="w-5 h-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-gray-500">Welcome, {admin?.name || 'Admin'}</span>
            <div className="w-8 h-8 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-sm font-semibold">
              {admin?.name?.[0] || 'A'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

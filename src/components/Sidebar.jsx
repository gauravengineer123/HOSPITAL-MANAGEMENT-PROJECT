import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuthStore } from '../store';

export default function Sidebar() {
  const [isOpen, setIsOpen] = React.useState(true);
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/patients', label: 'Patients', icon: '👥' },
    { path: '/doctors', label: 'Doctors', icon: '👨‍⚕️' },
    { path: '/appointments', label: 'Appointments', icon: '📅' },
    { path: '/beds', label: 'Bed Management', icon: '🛏️' },
    { path: '/billings', label: 'Billings', icon: '💳' },
    { path: '/medicines', label: 'Medicines', icon: '💊' },
    { path: '/lab', label: 'Lab Tests', icon: '🧬' },
    { path: '/reports', label: 'Reports', icon: '📋' },
    { path: '/staff', label: 'Staff', icon: '👔' },
  ];

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setIsOpen(false)} />}
      
      <div className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white shadow-xl z-30 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="p-6 border-b border-blue-700">
          <h1 className="text-2xl font-bold">HMS</h1>
          <p className="text-sm text-blue-200">Hospital Management</p>
        </div>

        <nav className="p-4 overflow-y-auto h-[calc(100vh-200px)]">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                location.pathname === item.path
                  ? 'bg-blue-600 font-semibold'
                  : 'hover:bg-blue-700'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-700">
          {user && (
            <div className="mb-4 text-sm">
              <p className="font-semibold">{user.name}</p>
              <p className="text-blue-200">{user.role}</p>
            </div>
          )}
          <button
            onClick={() => {
              logout();
              window.location.href = '/login';
            }}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed md:hidden bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg z-20"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );
}

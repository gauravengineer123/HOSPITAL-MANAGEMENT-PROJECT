import React from 'react';
import { Bell, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-white shadow-md p-6 rounded-lg mb-8 flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Hospital Management System</h1>
        <p className="text-gray-600">Welcome back!</p>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
          <Bell size={24} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>
        
        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
          <Settings size={24} className="text-gray-600" />
        </button>
        
        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
          <User size={24} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}

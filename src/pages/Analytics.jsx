import React from 'react';
import Header from '../components/Header';
import { BarChart3, Users, TrendingUp } from 'lucide-react';

export default function Analytics() {
  const stats = [
    { label: 'Total Patients', value: 245, change: '+12%' },
    { label: 'New Appointments', value: 58, change: '+8%' },
    { label: 'Revenue', value: '₹2,45,000', change: '+15%' },
    { label: 'Avg. Rating', value: '4.8/5', change: '+0.2' },
  ];

  return (
    <div className="ml-64 p-8">
      <Header />
      <h2 className="text-2xl font-bold mb-6">Analytics & Insights</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
            <p className="text-green-600 text-sm mt-2">{stat.change} from last month</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Patient Trends</h3>
          <div className="h-64 bg-gradient-to-r from-blue-100 to-blue-50 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart Placeholder</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Department Performance</h3>
          <div className="h-64 bg-gradient-to-r from-green-100 to-green-50 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  );
}

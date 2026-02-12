import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Departments() {
  const [departments, setDepartments] = useState([
    { id: 1, name: 'Cardiology', head: 'Dr. Amit Sharma', phone: '9876543220', email: 'cardiology@hospital.com', beds: 10 },
    { id: 2, name: 'Neurology', head: 'Dr. Neha Patel', phone: '9876543221', email: 'neurology@hospital.com', beds: 8 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', head: '', phone: '', email: '', beds: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setDepartments(departments.map(d => d.id === editingId ? { ...d, ...formData } : d));
      setEditingId(null);
    } else {
      setDepartments([...departments, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: '', head: '', phone: '', email: '', beds: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Departments</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Department
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Department Name</th>
                <th className="px-6 py-3 text-left">Head</th>
                <th className="px-6 py-3 text-left">Contact</th>
                <th className="px-6 py-3 text-left">Total Beds</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map(dept => (
                <tr key={dept.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{dept.id}</td>
                  <td className="px-6 py-4 font-semibold">{dept.name}</td>
                  <td className="px-6 py-4">{dept.head}</td>
                  <td className="px-6 py-4">{dept.phone}</td>
                  <td className="px-6 py-4">{dept.beds}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button onClick={() => { setFormData(dept); setEditingId(dept.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                    <button onClick={() => setDepartments(departments.filter(d => d.id !== dept.id))} className="text-red-600"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Add Department</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Department Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Department Head" value={formData.head} onChange={(e) => setFormData({ ...formData, head: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="number" placeholder="Total Beds" value={formData.beds} onChange={(e) => setFormData({ ...formData, beds: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <div className="flex gap-4">
                <button type="submit" className="flex-1 btn-primary">Save</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

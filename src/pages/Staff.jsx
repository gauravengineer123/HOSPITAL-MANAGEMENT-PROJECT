import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Staff() {
  const [staffMembers, setStaffMembers] = useState([
    { id: 1, name: 'Ramesh Kumar', role: 'Nurse', contact: '9876543230', email: 'ramesh@hospital.com', department: 'General Ward' },
    { id: 2, name: 'Sneha Gupta', role: 'Receptionist', contact: '9876543231', email: 'sneha@hospital.com', department: 'Front Desk' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '', contact: '', email: '', department: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setStaffMembers(staffMembers.map(s => s.id === editingId ? { ...s, ...formData } : s));
      setEditingId(null);
    } else {
      setStaffMembers([...staffMembers, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: '', role: '', contact: '', email: '', department: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Staff Management</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Staff
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {staffMembers.map(staff => (
            <div key={staff.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{staff.name}</h3>
                  <p className="text-sm text-gray-600">{staff.role}</p>
                  <p className="text-xs text-gray-500">{staff.department}</p>
                </div>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">{staff.role}</span>
              </div>
              <p className="text-sm mb-2">📞 {staff.contact}</p>
              <p className="text-sm mb-4">✉️ {staff.email}</p>
              <div className="flex gap-2">
                <button onClick={() => { setFormData(staff); setEditingId(staff.id); setIsModalOpen(true); }} className="flex-1 text-blue-600 hover:bg-blue-50 px-3 py-2 rounded"><Edit size={18} /></button>
                <button onClick={() => setStaffMembers(staffMembers.filter(s => s.id !== staff.id))} className="flex-1 text-red-600 hover:bg-red-50 px-3 py-2 rounded"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Staff' : 'Add New Staff'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required>
                <option value="">Select Role</option>
                <option value="Nurse">Nurse</option>
                <option value="Receptionist">Receptionist</option>
                <option value="Technician">Technician</option>
                <option value="Attendant">Attendant</option>
              </select>
              <input type="text" placeholder="Contact" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Department" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

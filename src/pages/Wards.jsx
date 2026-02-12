import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Wards() {
  const [wards, setWards] = useState([
    { id: 1, name: 'General Ward', totalBeds: 20, occupiedBeds: 15, inChargeDoctor: 'Dr. Amit Sharma', phone: '9876543220' },
    { id: 2, name: 'ICU', totalBeds: 10, occupiedBeds: 8, inChargeDoctor: 'Dr. Neha Patel', phone: '9876543221' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', totalBeds: '', occupiedBeds: '', inChargeDoctor: '', phone: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setWards(wards.map(w => w.id === editingId ? { ...w, ...formData } : w));
      setEditingId(null);
    } else {
      setWards([...wards, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: '', totalBeds: '', occupiedBeds: '', inChargeDoctor: '', phone: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Wards</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Ward
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wards.map(ward => (
            <div key={ward.id} className="border rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg">{ward.name}</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-semibold">
                  {ward.occupiedBeds}/{ward.totalBeds}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${(ward.occupiedBeds / ward.totalBeds) * 100}%` }}></div>
              </div>
              <p className="text-sm text-gray-600 mb-3">In Charge: {ward.inChargeDoctor}</p>
              <p className="text-sm text-gray-600 mb-4">Contact: {ward.phone}</p>
              <div className="flex gap-2">
                <button onClick={() => { setFormData(ward); setEditingId(ward.id); setIsModalOpen(true); }} className="flex-1 text-blue-600"><Edit size={18} /></button>
                <button onClick={() => setWards(wards.filter(w => w.id !== ward.id))} className="flex-1 text-red-600"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Add Ward</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Ward Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="number" placeholder="Total Beds" value={formData.totalBeds} onChange={(e) => setFormData({ ...formData, totalBeds: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="number" placeholder="Occupied Beds" value={formData.occupiedBeds} onChange={(e) => setFormData({ ...formData, occupiedBeds: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="In Charge Doctor" value={formData.inChargeDoctor} onChange={(e) => setFormData({ ...formData, inChargeDoctor: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

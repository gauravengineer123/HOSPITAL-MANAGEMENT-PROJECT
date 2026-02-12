import React, { useState } from 'react';
import Header from '../components/Header';
import { useBedStore } from '../store';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function BedManagement() {
  const { beds, addBed, updateBed, deleteBed } = useBedStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ roomNo: '', bedNo: '', status: 'Available', ward: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateBed(editingId, formData);
    else addBed(formData);
    setFormData({ roomNo: '', bedNo: '', status: 'Available', ward: '' });
    setIsModalOpen(false);
    setEditingId(null);
  };

  const occupiedBeds = beds.filter(b => b.status === 'Occupied').length;

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Bed Management</h2>
            <p className="text-gray-600">Occupied: {occupiedBeds}/{beds.length}</p>
          </div>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Bed
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {beds.map(bed => (
            <div key={bed.id} className={`p-4 rounded-lg border-2 ${bed.status === 'Occupied' ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50'}`}>
              <p className="font-bold">Room {bed.roomNo} - Bed {bed.bedNo}</p>
              <p className="text-sm text-gray-600">Ward: {bed.ward}</p>
              <p className="mt-2 text-sm font-semibold">{bed.status}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={() => { setFormData(bed); setEditingId(bed.id); setIsModalOpen(true); }} className="text-blue-600 text-sm"><Edit size={16} /></button>
                <button onClick={() => deleteBed(bed.id)} className="text-red-600 text-sm"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Bed' : 'Add New Bed'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Room No" value={formData.roomNo} onChange={(e) => setFormData({ ...formData, roomNo: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Bed No" value={formData.bedNo} onChange={(e) => setFormData({ ...formData, bedNo: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <select value={formData.ward} onChange={(e) => setFormData({ ...formData, ward: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required>
                <option value="">Select Ward</option>
                <option value="General">General</option>
                <option value="ICU">ICU</option>
                <option value="Maternity">Maternity</option>
              </select>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
              </select>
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

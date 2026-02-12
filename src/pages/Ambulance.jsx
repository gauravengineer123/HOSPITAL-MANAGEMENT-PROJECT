import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Ambulance() {
  const [ambulances, setAmbulances] = useState([
    { id: 1, vehicleNo: 'MH-01-AB-1234', driver: 'Ravi Kumar', contact: '9876543240', status: 'Available', location: 'Hospital' },
    { id: 2, vehicleNo: 'MH-01-AB-5678', driver: 'Vikram Singh', contact: '9876543241', status: 'On Duty', location: 'Downtown' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ vehicleNo: '', driver: '', contact: '', status: 'Available', location: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setAmbulances(ambulances.map(a => a.id === editingId ? { ...a, ...formData } : a));
      setEditingId(null);
    } else {
      setAmbulances([...ambulances, { ...formData, id: Date.now() }]);
    }
    setFormData({ vehicleNo: '', driver: '', contact: '', status: 'Available', location: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Ambulance Management</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Ambulance
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ambulances.map(ambulance => (
            <div key={ambulance.id} className={`border rounded-lg p-4 ${ambulance.status === 'Available' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{ambulance.vehicleNo}</h3>
                  <p className="text-sm text-gray-600">Driver: {ambulance.driver}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${ambulance.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {ambulance.status}
                </span>
              </div>
              <p className="text-sm mb-2">📞 {ambulance.contact}</p>
              <p className="text-sm mb-4">📍 {ambulance.location}</p>
              <div className="flex gap-2">
                <button onClick={() => { setFormData(ambulance); setEditingId(ambulance.id); setIsModalOpen(true); }} className="flex-1 text-blue-600"><Edit size={18} /></button>
                <button onClick={() => setAmbulances(ambulances.filter(a => a.id !== ambulance.id))} className="flex-1 text-red-600"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Add Ambulance</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Vehicle Number" value={formData.vehicleNo} onChange={(e) => setFormData({ ...formData, vehicleNo: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Driver Name" value={formData.driver} onChange={(e) => setFormData({ ...formData, driver: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Contact" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                <option value="Available">Available</option>
                <option value="On Duty">On Duty</option>
                <option value="Maintenance">Maintenance</option>
              </select>
              <input type="text" placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

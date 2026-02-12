import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([
    { id: 1, patientName: 'Raj Kumar', doctorName: 'Dr. Amit', medicines: 'Paracetamol, Cough Syrup', date: '2025-01-10', validity: '2025-02-10' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ patientName: '', doctorName: '', medicines: '', date: '', validity: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setPrescriptions(prescriptions.map(p => p.id === editingId ? { ...p, ...formData } : p));
      setEditingId(null);
    } else {
      setPrescriptions([...prescriptions, { ...formData, id: Date.now() }]);
    }
    setFormData({ patientName: '', doctorName: '', medicines: '', date: '', validity: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Prescriptions</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Prescription
          </button>
        </div>

        <div className="space-y-4">
          {prescriptions.map(prescription => (
            <div key={prescription.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{prescription.patientName}</h3>
                  <p className="text-sm text-gray-600">Prescribed by: {prescription.doctorName}</p>
                  <p className="text-sm mt-2">Medicines: {prescription.medicines}</p>
                  <p className="text-xs text-gray-500 mt-2">Date: {prescription.date} | Valid until: {prescription.validity}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setFormData(prescription); setEditingId(prescription.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                  <button onClick={() => setPrescriptions(prescriptions.filter(p => p.id !== prescription.id))} className="text-red-600"><Trash2 size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Add Prescription</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Patient Name" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Doctor Name" value={formData.doctorName} onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <textarea placeholder="Medicines" value={formData.medicines} onChange={(e) => setFormData({ ...formData, medicines: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required rows="3"></textarea>
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="date" value={formData.validity} onChange={(e) => setFormData({ ...formData, validity: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

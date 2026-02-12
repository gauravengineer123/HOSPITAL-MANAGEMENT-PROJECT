import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function MedicalRecords() {
  const [records, setRecords] = useState([
    { id: 1, patientName: 'Raj Kumar', recordType: 'Chest X-Ray', date: '2025-01-10', doctor: 'Dr. Amit', status: 'Completed' },
    { id: 2, patientName: 'Priya Singh', recordType: 'Blood Report', date: '2025-01-12', doctor: 'Dr. Neha', status: 'Completed' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ patientName: '', recordType: '', date: '', doctor: '', status: 'Completed' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setRecords(records.map(r => r.id === editingId ? { ...r, ...formData } : r));
      setEditingId(null);
    } else {
      setRecords([...records, { ...formData, id: Date.now() }]);
    }
    setFormData({ patientName: '', recordType: '', date: '', doctor: '', status: 'Completed' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Medical Records</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Record
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Patient Name</th>
                <th className="px-6 py-3 text-left">Record Type</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Doctor</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map(record => (
                <tr key={record.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{record.id}</td>
                  <td className="px-6 py-4 font-semibold">{record.patientName}</td>
                  <td className="px-6 py-4">{record.recordType}</td>
                  <td className="px-6 py-4">{record.date}</td>
                  <td className="px-6 py-4">{record.doctor}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{record.status}</span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button onClick={() => { setFormData(record); setEditingId(record.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                    <button onClick={() => setRecords(records.filter(r => r.id !== record.id))} className="text-red-600"><Trash2 size={18} /></button>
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
            <h3 className="text-2xl font-bold mb-6">Add Medical Record</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Patient Name" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Record Type" value={formData.recordType} onChange={(e) => setFormData({ ...formData, recordType: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Doctor Name" value={formData.doctor} onChange={(e) => setFormData({ ...formData, doctor: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

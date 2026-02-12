import React, { useState } from 'react';
import Header from '../components/Header';
import { usePatientsStore } from '../store';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function LabTests() {
  const patients = usePatientsStore(state => state.patients);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [labTests, setLabTests] = useState([
    { id: 1, patientId: 1, testName: 'Blood Test', date: '2025-01-10', status: 'Completed', result: 'Normal' },
    { id: 2, patientId: 2, testName: 'Urine Test', date: '2025-01-12', status: 'Pending', result: '-' },
  ]);
  const [formData, setFormData] = useState({ patientId: '', testName: '', date: '', status: 'Pending', result: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setLabTests(labTests.map(t => t.id === editingId ? { ...t, ...formData } : t));
      setEditingId(null);
    } else {
      setLabTests([...labTests, { ...formData, id: Date.now() }]);
    }
    setFormData({ patientId: '', testName: '', date: '', status: 'Pending', result: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Lab Tests</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Lab Test
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Test Name</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Result</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {labTests.map(test => {
                const patient = patients.find(p => p.id == test.patientId);
                return (
                  <tr key={test.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{test.id}</td>
                    <td className="px-6 py-4">{patient?.name || 'N/A'}</td>
                    <td className="px-6 py-4">{test.testName}</td>
                    <td className="px-6 py-4">{test.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${test.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {test.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{test.result}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => { setFormData(test); setEditingId(test.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                      <button onClick={() => setLabTests(labTests.filter(t => t.id !== test.id))} className="text-red-600"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Add Lab Test</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required>
                <option value="">Select Patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input type="text" placeholder="Test Name" value={formData.testName} onChange={(e) => setFormData({ ...formData, testName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              <input type="text" placeholder="Result" value={formData.result} onChange={(e) => setFormData({ ...formData, result: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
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

import React, { useState } from 'react';
import Header from '../components/Header';
import { usePatientsStore } from '../store';
import { Plus, Edit, Trash2, Search } from 'lucide-react';

export default function Patients() {
  const { patients, addPatient, updatePatient, deletePatient } = usePatientsStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', age: '', gender: '', contact: '', email: '', bloodGroup: '', address: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updatePatient(editingId, formData);
      setEditingId(null);
    } else {
      addPatient(formData);
    }
    setFormData({ name: '', age: '', gender: '', contact: '', email: '', bloodGroup: '', address: '' });
    setIsModalOpen(false);
  };

  const handleEdit = (patient) => {
    setFormData(patient);
    setEditingId(patient.id);
    setIsModalOpen(true);
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.contact.includes(searchTerm)
  );

  return (
    <div className="ml-64 p-8">
      <Header />

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Patients Management</h2>
          <button
            onClick={() => { setIsModalOpen(true); setEditingId(null); setFormData({ name: '', age: '', gender: '', contact: '', email: '', bloodGroup: '', address: '' }); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Patient
          </button>
        </div>

        <div className="mb-6 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or contact..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">ID</th>
                <th className="px-6 py-3 text-left font-semibold">Name</th>
                <th className="px-6 py-3 text-left font-semibold">Age</th>
                <th className="px-6 py-3 text-left font-semibold">Contact</th>
                <th className="px-6 py-3 text-left font-semibold">Blood Group</th>
                <th className="px-6 py-3 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(patient => (
                <tr key={patient.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{patient.id}</td>
                  <td className="px-6 py-4 font-semibold">{patient.name}</td>
                  <td className="px-6 py-4">{patient.age}</td>
                  <td className="px-6 py-4">{patient.contact}</td>
                  <td className="px-6 py-4"><span className="bg-red-100 text-red-800 px-2 py-1 rounded">{patient.bloodGroup}</span></td>
                  <td className="px-6 py-4 flex gap-2">
                    <button onClick={() => handleEdit(patient)} className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                    <button onClick={() => deletePatient(patient.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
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
            <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Patient' : 'Add New Patient'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {Object.keys(formData).map(key => (
                <input
                  key={key}
                  type={key === 'age' ? 'number' : 'text'}
                  placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                  value={formData[key]}
                  onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              ))}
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

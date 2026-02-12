import React, { useState } from 'react';
import Header from '../components/Header';
import { useBillingsStore, usePatientsStore } from '../store';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Billings() {
  const { billings, addBilling, updateBilling, deleteBilling } = useBillingsStore();
  const patients = usePatientsStore(state => state.patients);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ patientId: '', amount: '', date: '', status: 'Pending', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateBilling(editingId, formData);
    else addBilling(formData);
    setFormData({ patientId: '', amount: '', date: '', status: 'Pending', description: '' });
    setIsModalOpen(false);
    setEditingId(null);
  };

  const totalAmount = billings.reduce((sum, b) => sum + parseFloat(b.amount || 0), 0);
  const paidAmount = billings.filter(b => b.status === 'Paid').reduce((sum, b) => sum + parseFloat(b.amount || 0), 0);

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">Total Billings</p>
          <p className="text-3xl font-bold">₹{totalAmount}</p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <p className="text-gray-600">Paid Amount</p>
          <p className="text-3xl font-bold">₹{paidAmount}</p>
        </div>
        <div className="bg-red-50 p-6 rounded-lg shadow">
          <p className="text-gray-600">Pending Amount</p>
          <p className="text-3xl font-bold">₹{totalAmount - paidAmount}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Billings & Invoices</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Billing
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {billings.map(bill => {
                const patient = patients.find(p => p.id == bill.patientId);
                return (
                  <tr key={bill.id} className="border-b">
                    <td className="px-6 py-4">{bill.id}</td>
                    <td className="px-6 py-4">{patient?.name || 'N/A'}</td>
                    <td className="px-6 py-4">₹{bill.amount}</td>
                    <td className="px-6 py-4">{bill.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${bill.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => { setFormData(bill); setEditingId(bill.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                      <button onClick={() => deleteBilling(bill.id)} className="text-red-600"><Trash2 size={18} /></button>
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
            <h3 className="text-2xl font-bold mb-6">Add Billing</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required>
                <option value="">Select Patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input type="number" placeholder="Amount" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="text" placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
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

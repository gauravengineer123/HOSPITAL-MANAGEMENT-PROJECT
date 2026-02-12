import React, { useState } from 'react';
import Header from '../components/Header';
import { useMedicinesStore } from '../store';
import { Plus, Edit, Trash2, AlertTriangle } from 'lucide-react';

export default function Medicines() {
  const { medicines, addMedicine, updateMedicine, deleteMedicine } = useMedicinesStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', stock: '', price: '', expiry: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateMedicine(editingId, formData);
    else addMedicine(formData);
    setFormData({ name: '', stock: '', price: '', expiry: '' });
    setIsModalOpen(false);
    setEditingId(null);
  };

  const lowStockMedicines = medicines.filter(m => m.stock < 20);

  return (
    <div className="ml-64 p-8">
      <Header />

      {lowStockMedicines.length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
          <div className="flex items-start">
            <AlertTriangle className="text-yellow-600 mr-3" size={20} />
            <div>
              <h3 className="font-semibold text-yellow-800">Low Stock Alert</h3>
              <p className="text-sm text-yellow-700">{lowStockMedicines.length} medicines have stock below 20 units</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Medicines Inventory</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add Medicine
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Stock</th>
                <th className="px-6 py-3 text-left">Price (₹)</th>
                <th className="px-6 py-3 text-left">Expiry Date</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map(med => (
                <tr key={med.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{med.id}</td>
                  <td className="px-6 py-4 font-semibold">{med.name}</td>
                  <td className="px-6 py-4">
                    <span className={`${med.stock < 20 ? 'text-red-600 font-bold' : ''}`}>{med.stock} units</span>
                  </td>
                  <td className="px-6 py-4">₹{med.price}</td>
                  <td className="px-6 py-4">{med.expiry}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button onClick={() => { setFormData(med); setEditingId(med.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
                    <button onClick={() => deleteMedicine(med.id)} className="text-red-600"><Trash2 size={18} /></button>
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
            <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Medicine' : 'Add New Medicine'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Medicine Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="number" placeholder="Stock Quantity" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="number" placeholder="Price (₹)" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <input type="date" value={formData.expiry} onChange={(e) => setFormData({ ...formData, expiry: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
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

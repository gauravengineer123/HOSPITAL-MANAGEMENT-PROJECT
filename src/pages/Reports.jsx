import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Reports() {
  const [reports, setReports] = useState([
    { id: 1, title: 'Monthly Patient Report', date: '2025-01-10', type: 'Monthly', status: 'Generated' },
    { id: 2, title: 'Department Performance', date: '2025-01-05', type: 'Performance', status: 'Generated' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', date: '', type: '', status: 'Generated' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setReports(reports.map(r => r.id === editingId ? { ...r, ...formData } : r));
      setEditingId(null);
    } else {
      setReports([...reports, { ...formData, id: Date.now() }]);
    }
    setFormData({ title: '', date: '', type: '', status: 'Generated' });
    setIsModalOpen(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Reports</h2>
          <button onClick={() => { setIsModalOpen(true); setEditingId(null); }} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Generate Report
          </button>
        </div>

        <div className="space-y-4">
          {reports.map(report => (
            <div key={report.id} className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50">
              <div>
                <h3 className="font-bold text-lg">{report.title}</h3>
                <p className="text-sm text-gray-600">{report.type} • {report.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{report.status}</span>
                <button className="btn-primary text-sm">Download</button>
                <button onClick={() => { setFormData(report); setEditingId(report.id); setIsModalOpen(true); }} className="text-blue-600"><Edit size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6">Generate Report</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Report Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required>
                <option value="">Select Type</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Performance">Performance</option>
                <option value="Financial">Financial</option>
              </select>
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg" required />
              <div className="flex gap-4">
                <button type="submit" className="flex-1 btn-primary">Generate</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

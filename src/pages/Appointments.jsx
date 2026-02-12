import React, { useState } from 'react';
import Header from '../components/Header';
import { useAppointmentsStore, usePatientsStore, useDoctorsStore } from '../store';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';

export default function Appointments() {
  const { appointments, addAppointment, updateAppointment, deleteAppointment } = useAppointmentsStore();
  const patients = usePatientsStore(state => state.patients);
  const doctors = useDoctorsStore(state => state.doctors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    patientId: '', doctorId: '', date: '', time: '', status: 'Scheduled'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateAppointment(editingId, formData);
      setEditingId(null);
    } else {
      addAppointment(formData);
    }
    setFormData({ patientId: '', doctorId: '', date: '', time: '', status: 'Scheduled' });
    setIsModalOpen(false);
  };

  const handleEdit = (appointment) => {
    setFormData(appointment);
    setEditingId(appointment.id);
    setIsModalOpen(true);
  };

  return (
    <div className="ml-64 p-8">
      <Header />

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Appointments Management</h2>
          <button
            onClick={() => { setIsModalOpen(true); setEditingId(null); setFormData({ patientId: '', doctorId: '', date: '', time: '', status: 'Scheduled' }); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Book Appointment
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">ID</th>
                <th className="px-6 py-3 text-left font-semibold">Patient</th>
                <th className="px-6 py-3 text-left font-semibold">Doctor</th>
                <th className="px-6 py-3 text-left font-semibold">Date</th>
                <th className="px-6 py-3 text-left font-semibold">Time</th>
                <th className="px-6 py-3 text-left font-semibold">Status</th>
                <th className="px-6 py-3 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(apt => {
                const patient = patients.find(p => p.id == apt.patientId);
                const doctor = doctors.find(d => d.id == apt.doctorId);
                return (
                  <tr key={apt.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{apt.id}</td>
                    <td className="px-6 py-4">{patient?.name || 'N/A'}</td>
                    <td className="px-6 py-4">{doctor?.name || 'N/A'}</td>
                    <td className="px-6 py-4">{apt.date}</td>
                    <td className="px-6 py-4">{apt.time}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => handleEdit(apt)} className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                      <button onClick={() => deleteAppointment(apt.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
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
            <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Appointment' : 'Book New Appointment'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                <option value="">Select Patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <select value={formData.doctorId} onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                <option value="">Select Doctor</option>
                {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
              </select>
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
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

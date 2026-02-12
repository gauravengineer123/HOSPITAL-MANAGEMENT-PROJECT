import React from 'react';
import Header from '../components/Header';
import { usePatientsStore, useDoctorsStore, useAppointmentsStore, useBedStore } from '../store';
import { TrendingUp, Users, Calendar, Home } from 'lucide-react';

export default function Dashboard() {
  const patients = usePatientsStore(state => state.patients);
  const doctors = useDoctorsStore(state => state.doctors);
  const appointments = useAppointmentsStore(state => state.appointments);
  const beds = useBedStore(state => state.beds);

  const statsCards = [
    { title: 'Total Patients', value: patients.length, color: 'bg-blue-500', icon: Users },
    { title: 'Total Doctors', value: doctors.length, color: 'bg-green-500', icon: Users },
    { title: 'Appointments', value: appointments.length, color: 'bg-yellow-500', icon: Calendar },
    { title: 'Available Beds', value: beds.filter(b => b.status === 'Available').length, color: 'bg-purple-500', icon: Home },
  ];

  return (
    <div className="ml-64 p-8">
      <Header />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 font-medium">{stat.title}</p>
                  <p className="text-4xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Recent Appointments</h2>
          <div className="space-y-4">
            {appointments.slice(0, 5).map(apt => (
              <div key={apt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-semibold">Appointment #{apt.id}</p>
                  <p className="text-sm text-gray-600">{apt.date} at {apt.time}</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{apt.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Bed Occupancy</h2>
          <div className="space-y-2">
            {beds.map(bed => (
              <div key={bed.id} className="flex justify-between items-center p-2">
                <span className="font-medium">Room {bed.roomNo} - Bed {bed.bedNo}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  bed.status === 'Occupied' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  {bed.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

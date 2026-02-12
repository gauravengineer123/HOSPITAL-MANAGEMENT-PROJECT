import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: (userData) => set({ user: userData, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setUser: (user) => set({ user }),
}));

export const usePatientsStore = create((set) => ({
  patients: [
    { id: 1, name: 'Raj Kumar', age: 45, gender: 'Male', contact: '9876543210', email: 'raj@email.com', bloodGroup: 'O+', address: 'New Delhi' },
    { id: 2, name: 'Priya Singh', age: 32, gender: 'Female', contact: '9876543211', email: 'priya@email.com', bloodGroup: 'B+', address: 'Mumbai' },
  ],
  
  addPatient: (patient) => set((state) => ({
    patients: [...state.patients, { ...patient, id: Date.now() }]
  })),
  
  updatePatient: (id, updatedData) => set((state) => ({
    patients: state.patients.map(p => p.id === id ? { ...p, ...updatedData } : p)
  })),
  
  deletePatient: (id) => set((state) => ({
    patients: state.patients.filter(p => p.id !== id)
  })),
  
  getPatient: (id) => (state) => state.patients.find(p => p.id === id),
}));

export const useDoctorsStore = create((set) => ({
  doctors: [
    { id: 1, name: 'Dr. Amit Sharma', specialization: 'Cardiology', contact: '9876543220', email: 'amit@hospital.com', experience: 15, available: true },
    { id: 2, name: 'Dr. Neha Patel', specialization: 'Neurology', contact: '9876543221', email: 'neha@hospital.com', experience: 10, available: true },
  ],
  
  addDoctor: (doctor) => set((state) => ({
    doctors: [...state.doctors, { ...doctor, id: Date.now() }]
  })),
  
  updateDoctor: (id, updatedData) => set((state) => ({
    doctors: state.doctors.map(d => d.id === id ? { ...d, ...updatedData } : d)
  })),
  
  deleteDoctor: (id) => set((state) => ({
    doctors: state.doctors.filter(d => d.id !== id)
  })),
}));

export const useAppointmentsStore = create((set) => ({
  appointments: [
    { id: 1, patientId: 1, doctorId: 1, date: '2025-01-15', time: '10:00', status: 'Scheduled' },
    { id: 2, patientId: 2, doctorId: 2, date: '2025-01-16', time: '14:00', status: 'Scheduled' },
  ],
  
  addAppointment: (appointment) => set((state) => ({
    appointments: [...state.appointments, { ...appointment, id: Date.now() }]
  })),
  
  updateAppointment: (id, updatedData) => set((state) => ({
    appointments: state.appointments.map(a => a.id === id ? { ...a, ...updatedData } : a)
  })),
  
  deleteAppointment: (id) => set((state) => ({
    appointments: state.appointments.filter(a => a.id !== id)
  })),
  
  getAppointmentsByPatient: (patientId) => (state) => 
    state.appointments.filter(a => a.patientId === patientId),
}));

export const useBedStore = create((set) => ({
  beds: [
    { id: 1, roomNo: '101', bedNo: 'A', status: 'Occupied', patientId: 1, ward: 'General' },
    { id: 2, roomNo: '101', bedNo: 'B', status: 'Available', patientId: null, ward: 'General' },
    { id: 3, roomNo: '102', bedNo: 'A', status: 'Available', patientId: null, ward: 'ICU' },
  ],
  
  addBed: (bed) => set((state) => ({
    beds: [...state.beds, { ...bed, id: Date.now() }]
  })),
  
  updateBed: (id, updatedData) => set((state) => ({
    beds: state.beds.map(b => b.id === id ? { ...b, ...updatedData } : b)
  })),
  
  deleteBed: (id) => set((state) => ({
    beds: state.beds.filter(b => b.id !== id)
  })),
}));

export const useBillingsStore = create((set) => ({
  billings: [
    { id: 1, patientId: 1, amount: 5000, date: '2025-01-10', status: 'Paid', description: 'Consultation' },
    { id: 2, patientId: 2, amount: 8000, date: '2025-01-12', status: 'Pending', description: 'Lab Tests' },
  ],
  
  addBilling: (billing) => set((state) => ({
    billings: [...state.billings, { ...billing, id: Date.now() }]
  })),
  
  updateBilling: (id, updatedData) => set((state) => ({
    billings: state.billings.map(b => b.id === id ? { ...b, ...updatedData } : b)
  })),
  
  deleteBilling: (id) => set((state) => ({
    billings: state.billings.filter(b => b.id !== id)
  })),
}));

export const useMedicinesStore = create((set) => ({
  medicines: [
    { id: 1, name: 'Paracetamol', stock: 100, price: 50, expiry: '2026-12-31' },
    { id: 2, name: 'Amoxicillin', stock: 50, price: 150, expiry: '2025-06-30' },
  ],
  
  addMedicine: (medicine) => set((state) => ({
    medicines: [...state.medicines, { ...medicine, id: Date.now() }]
  })),
  
  updateMedicine: (id, updatedData) => set((state) => ({
    medicines: state.medicines.map(m => m.id === id ? { ...m, ...updatedData } : m)
  })),
  
  deleteMedicine: (id) => set((state) => ({
    medicines: state.medicines.filter(m => m.id !== id)
  })),
}));

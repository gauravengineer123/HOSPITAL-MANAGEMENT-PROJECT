import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import BedManagement from './pages/BedManagement';
import Billings from './pages/Billings';
import Medicines from './pages/Medicines';
import LabTests from './pages/LabTests';
import Reports from './pages/Reports';
import Staff from './pages/Staff';
import Departments from './pages/Departments';
import Prescriptions from './pages/Prescriptions';
import Wards from './pages/Wards';
import Analytics from './pages/Analytics';
import Ambulance from './pages/Ambulance';
import MedicalRecords from './pages/MedicalRecords';
import Settings from './pages/Settings';

import './index.css';

function ProtectedRoute({ element, isAuthenticated }) {
  return isAuthenticated ? element : <Navigate to="/login" />;
}

export default function App() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  return (
    <Router>
      {isAuthenticated && <Sidebar />}
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              element={<Dashboard />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/patients"
          element={
            <ProtectedRoute
              element={<Patients />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/doctors"
          element={
            <ProtectedRoute
              element={<Doctors />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute
              element={<Appointments />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/beds"
          element={
            <ProtectedRoute
              element={<BedManagement />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/billings"
          element={
            <ProtectedRoute
              element={<Billings />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/medicines"
          element={
            <ProtectedRoute
              element={<Medicines />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/lab"
          element={
            <ProtectedRoute
              element={<LabTests />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute
              element={<Reports />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/staff"
          element={
            <ProtectedRoute
              element={<Staff />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/departments"
          element={
            <ProtectedRoute
              element={<Departments />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/prescriptions"
          element={
            <ProtectedRoute
              element={<Prescriptions />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/wards"
          element={
            <ProtectedRoute
              element={<Wards />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute
              element={<Analytics />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/ambulance"
          element={
            <ProtectedRoute
              element={<Ambulance />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/medical-records"
          element={
            <ProtectedRoute
              element={<MedicalRecords />}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute
              element={<Settings />}
              isAuthenticated={isAuthenticated}
            />
          }
        />

        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

# Hospital Management System (HMS)

A comprehensive React.js-based Hospital Management System with full CRUD functionality for managing hospital operations.

## Features

### 20+ Pages with Complete Functionality:

1. **Dashboard** - Overview of hospital statistics and recent activities
2. **Patients Management** - Add, edit, delete, and search patients
3. **Doctors Management** - Manage doctor profiles and specializations
4. **Appointments** - Schedule, view, and manage appointments
5. **Bed Management** - Track bed availability and occupancy
6. **Billings & Invoices** - Generate and manage patient billings
7. **Medicines Inventory** - Manage medicines with stock tracking
8. **Lab Tests** - Record and track laboratory tests
9. **Reports** - Generate various hospital reports
10. **Staff Management** - Manage hospital staff profiles
11. **Departments** - Manage hospital departments
12. **Prescriptions** - Create and manage prescriptions
13. **Wards** - Manage hospital wards and occupancy
14. **Analytics** - View hospital analytics and insights
15. **Ambulance Management** - Track ambulance fleet
16. **Medical Records** - Maintain patient medical records
17. **Settings** - Hospital configuration settings
18. **Login** - Secure login system

## Tech Stack

- **Frontend**: React.js 18.2.0
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Date Handling**: date-fns

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Navigate to project directory:
```bash
cd e:/finalhms
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and go to:
```
http://localhost:3000
```

## Login Credentials

```
Email: admin@hospital.com
Password: password123
```

## Project Structure

```
finalhms/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Patients.jsx
│   │   ├── Doctors.jsx
│   │   ├── Appointments.jsx
│   │   ├── BedManagement.jsx
│   │   ├── Billings.jsx
│   │   ├── Medicines.jsx
│   │   ├── LabTests.jsx
│   │   ├── Reports.jsx
│   │   ├── Staff.jsx
│   │   ├── Departments.jsx
│   │   ├── Prescriptions.jsx
│   │   ├── Wards.jsx
│   │   ├── Analytics.jsx
│   │   ├── Ambulance.jsx
│   │   ├── MedicalRecords.jsx
│   │   ├── Settings.jsx
│   │   └── Login.jsx
│   ├── App.jsx
│   ├── store.js (Zustand store)
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Key Features

### State Management
All data is managed using Zustand with dedicated stores for:
- Authentication (useAuthStore)
- Patients (usePatientsStore)
- Doctors (useDoctorsStore)
- Appointments (useAppointmentsStore)
- Beds (useBedStore)
- Billings (useBillingsStore)
- Medicines (useMedicinesStore)

### CRUD Operations
- **Create**: Add new records via modal forms
- **Read**: Display records in tables and cards
- **Update**: Edit existing records
- **Delete**: Remove records with confirmation

### Search & Filter
- Patient search by name and contact
- Doctor search by name and specialization
- Real-time filtering

### Responsive Design
- Mobile-friendly sidebar
- Responsive grid layouts
- Adaptive tables and cards

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Future Enhancements

- Backend API integration
- Advanced analytics with charts
- Email notifications
- SMS alerts
- Video consultation
- Payment gateway integration
- Export to PDF/Excel
- Multi-user roles and permissions

## License

MIT License - Feel free to use this project for educational and commercial purposes.

## Support

For issues or questions, please contact the development team.

---

**Hospital Management System v1.0.0** | Built with React.js ❤️ vite. All Rights Are Reserved.
**Project Creation**| This Project made by Gaurav Malviya (Full Stack Developer-Batch-2026).



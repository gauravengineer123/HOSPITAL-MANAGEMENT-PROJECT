import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    hospitalName: 'Metro Hospital',
    address: '123, Main Street, City',
    phone: '9876543200',
    email: 'info@metrohospital.com',
    emergencyContact: '9876543210',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
    setIsEditing(false);
  };

  return (
    <div className="ml-64 p-8">
      <Header />
      <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Hospital Settings</h2>
          <button onClick={() => setIsEditing(!isEditing)} className={isEditing ? 'btn-success' : 'btn-primary'}>
            {isEditing ? 'Save Settings' : 'Edit'}
          </button>
        </div>

        <div className="space-y-6">
          {Object.entries(settings).map(([key, value]) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-600">{value}</p>
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <div className="mt-6 flex gap-4">
            <button onClick={handleSave} className="flex-1 btn-primary">Save</button>
            <button onClick={() => setIsEditing(false)} className="flex-1 btn-secondary">Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

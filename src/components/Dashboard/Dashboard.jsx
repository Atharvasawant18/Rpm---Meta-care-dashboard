import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import VitalsCard from '../VitalsCard/VitalsCard';
import PatientTable from '../PatientTable/PatientTable';

const Dashboard = () => {
  const [vitals, setVitals] = useState(generateVitals());

  // Function to simulate vitals
  function generateVitals() {
    return [
      {
        title: 'SpO2',
        value: Math.floor(Math.random() * 4 + 95), // 95-98%
        unit: '%',
        color: '#4caf50',
      },
      {
        title: 'Heart Rate',
        value: Math.floor(Math.random() * 30 + 60), // 60-90 bpm
        unit: 'bpm',
        color: '#f44336',
      },
      {
        title: 'Blood Pressure',
        value: `${Math.floor(Math.random() * 20 + 110)}/${Math.floor(Math.random() * 15 + 70)}`, // 110–130/70–85
        unit: 'mmHg',
        color: '#2196f3',
      },
      {
        title: 'Temperature',
        value: (Math.random() * 1.5 + 97.5).toFixed(1), // 97.5 – 99.0°F
        unit: '°F',
        color: '#ff9800',
      },
    ];
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setVitals(generateVitals());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Welcome to the RPM Dashboard</h2>

      <div className="vitals-container">
        {vitals.map((vital, idx) => (
          <VitalsCard key={idx} {...vital} />
        ))}
      </div>

      <PatientTable />
    </div>
  );
};

export default Dashboard;

import React from 'react';
import './PatientTable.css';

const samplePatients = [
  { id: 1, name: 'Ravi Patil', age: 65, condition: 'Hypertension' },
  { id: 2, name: 'Sunita Shah', age: 72, condition: 'Diabetes' },
  { id: 3, name: 'Amit Kumar', age: 59, condition: 'Heart Disease' },
];

const PatientTable = () => {
  return (
    <div className="patient-table-container">
      <h3>Patient List</h3>
      <table className="patient-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Condition</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {samplePatients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.condition}</td>
              <td><button className="view-btn">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;

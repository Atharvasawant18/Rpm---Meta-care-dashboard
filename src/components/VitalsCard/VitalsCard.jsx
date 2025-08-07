import React from 'react';
import './VitalsCard.css';

const VitalsCard = ({ title, value, unit, color }) => {
  return (
    <div className="vitals-card" style={{ borderLeft: `6px solid ${color}` }}>
      <h4>{title}</h4>
      <p className="vitals-value">
        {value} <span>{unit}</span>
      </p>
    </div>
  );
};

export default VitalsCard;

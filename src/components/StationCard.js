import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

export default function StationCard({ station, onClick }) {
  return (
    <div className="station-card" onClick={() => onClick(station)}>
      <h3>{station.name}</h3>
      <div className="station-address">
        <MapPin size={16} />
        <span>{station.address}</span>
      </div>
      
      <div className="gas-types">
        {station.gasTypes.map((type) => (
          <span key={type} className="badge">{type}</span>
        ))}
      </div>

      <div className="card-footer">
        <span className="vendor-name">{station.vendor}</span>
        <a 
          href={station.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          onClick={(e) => e.stopPropagation()} // Prevent clicking the card when clicking the link
          style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
        >
          Sivustolle <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

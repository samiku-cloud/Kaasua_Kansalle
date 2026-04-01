import React from 'react';
import StationCard from './StationCard';

export default function StationList({ stations, onStationClick, selectedStation }) {
  return (
    <div className="station-list">
      {stations.map(station => (
        <React.Fragment key={station.id}>
          <StationCard 
            station={station} 
            onClick={onStationClick} 
          />
        </React.Fragment>
      ))}
    </div>
  );
}

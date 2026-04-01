// components/Map.js
'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { ExternalLink } from 'lucide-react';

// Fix Leaflet's default icon path issues with bundlers
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

// Component to recenter map when selected station changes
function RecenterMap({ selectedStation }) {
  const map = useMap();
  useEffect(() => {
    if (selectedStation) {
      map.flyTo([selectedStation.lat, selectedStation.lng], 14, {
        animate: true,
        duration: 1.5
      });
    }
  }, [selectedStation, map]);
  return null;
}

export default function Map({ stations, selectedStation, onMarkerClick }) {
  // Center to Finland (approx)
  const defaultCenter = [62.5, 25.5];
  const defaultZoom = 6;

  return (
    <MapContainer 
      center={defaultCenter} 
      zoom={defaultZoom} 
      style={{ height: '100%', width: '100%', borderRadius: '16px' }}
      zoomControl={false} // Custom placing or just let it be default
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {stations.map(station => (
        <Marker 
          key={station.id} 
          position={[station.lat, station.lng]}
          icon={icon}
          eventHandlers={{
            click: () => {
              if (onMarkerClick) onMarkerClick(station);
            },
          }}
        >
          <Popup>
            <div style={{ padding: '4px', minWidth: '150px' }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '1.05rem' }}>{station.name}</h3>
              <p style={{ margin: '0 0 8px 0', color: '#64748b', fontSize: '0.9rem' }}>{station.address}</p>
              
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '8px' }}>
                {station.gasTypes.map(type => (
                  <span key={type} className="badge">{type}</span>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <strong style={{ fontSize: '0.85rem' }}>{station.vendor}</strong>
                <a 
                  href={station.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}
                >
                  Sivustolle <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      <RecenterMap selectedStation={selectedStation} />
    </MapContainer>
  );
}

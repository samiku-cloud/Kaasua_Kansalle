'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import React, { useState } from 'react';
import { stations } from '../data/stations';
import StationList from '../components/StationList';

// Load map component dynamically, since react-leaflet is not SSR compatible
const MapWithNoSSR = dynamic(() => import('../components/Map'), {
  ssr: false,
  loading: () => <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--card-bg)' }}>Ladataan karttaa...</div>
});

export default function Home() {
  const [selectedStation, setSelectedStation] = useState(null);

  const handleStationClick = (station) => {
    setSelectedStation(station);
  };

  return (
    <div className="app-container">
      <header className="header glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Image src="/logo.png" alt="Kaasua Kansalle Logo" width={80} height={80} style={{ marginBottom: '0.5rem' }} />
        <h1>Kaasua Kansalle</h1>
        <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Löydä biokaasun tankkausasemat Suomessa - Ei Gasumin asemia</p>
      </header>

      <main className="main-content">
        <aside className="sidebar glass-panel">
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--card-border)', fontWeight: '600' }}>
            Asemat ({stations.length})
          </div>
          <StationList 
            stations={stations} 
            onStationClick={handleStationClick} 
            selectedStation={selectedStation} 
          />
        </aside>

        <section className="map-container glass-panel">
          <MapWithNoSSR 
            stations={stations} 
            selectedStation={selectedStation} 
            onMarkerClick={handleStationClick} 
          />
        </section>
      </main>
    </div>
  );
}

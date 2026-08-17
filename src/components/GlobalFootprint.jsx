import React, { useState } from 'react';
import { Globe, MapPin } from 'lucide-react';
import './GlobalFootprint.css';

const regions = {
  row: [
    { name: 'CIS (Commonwealth of Independent States)' },
    { name: 'ASEAN Region' },
    { name: 'African Nations' },
    { name: 'LAC (Latin America & Caribbean)' },
    { name: 'GCC & MENA Regions' }
  ],
  regulated: [
    { name: 'European Union (EU)' },
    { name: 'United Kingdom (UK)' },
    { name: 'Country-Specific Dossier Formats' }
  ]
};

export default function GlobalFootprint() {
  const [activeTab, setActiveTab] = useState('row');

  return (
    <section id="markets" className="section footprint-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Global Regulatory Footprint</h2>
          <p className="section-subtitle">Bridging local health authority requirements with international regulatory standards.</p>
        </div>

        <div className="footprint-content">
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'row' ? 'active' : ''}`}
              onClick={() => setActiveTab('row')}
            >
              ROW & Emerging Markets
            </button>
            <button 
              className={`tab-btn ${activeTab === 'regulated' ? 'active' : ''}`}
              onClick={() => setActiveTab('regulated')}
            >
              Regulated Markets
            </button>
          </div>

          <div className="regions-grid">
            {regions[activeTab].map((region, index) => (
              <div key={index} className="region-card">
                <MapPin className="region-icon" size={24} />
                <span className="region-name">{region.name}</span>
              </div>
            ))}
          </div>
          
          <div className="world-map-illustration">
             <Globe size={200} className="globe-icon" />
             <div className="pulse pulse-1"></div>
             <div className="pulse pulse-2"></div>
             <div className="pulse pulse-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

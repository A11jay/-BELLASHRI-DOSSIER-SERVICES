import React from 'react';
import { Layers, FileSignature, Landmark } from 'lucide-react';
import './TechnicalFormats.css';

const formats = [
  {
    icon: <Layers size={40} />,
    title: 'eCTD / CTD Format',
    description: 'Full 5-module ICH standard structure, meticulously prepared for regulated markets with regional module 1 compliance.',
    features: ['ICH Guidelines', 'Module 1-5 Compilation', 'Publishing Ready']
  },
  {
    icon: <FileSignature size={40} />,
    title: 'ACTD Format',
    description: 'ASEAN Common Technical Dossier (4-part documentation) optimized for Southeast Asian health authorities.',
    features: ['ASEAN Guidelines', 'Part I-IV Structure', 'Country-specific adaptation']
  },
  {
    icon: <Landmark size={40} />,
    title: 'National / Regional Formats',
    description: 'Country-specific dossier formatting tailored for LATAM, CIS, and West & Central Africa (French/Portuguese/Spanish).',
    features: ['Local MoH Requirements', 'Language Translation Prep', 'Emerging Markets']
  }
];

export default function TechnicalFormats() {
  return (
    <section id="formats" className="section formats-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Technical Regulatory Formats</h2>
          <p className="section-subtitle">Delivering dossiers in exact compliance with target health authority specifications.</p>
        </div>

        <div className="formats-grid">
          {formats.map((format, index) => (
            <div key={index} className="format-card">
              <div className="format-icon">{format.icon}</div>
              <h3 className="format-title">{format.title}</h3>
              <p className="format-desc">{format.description}</p>
              
              <ul className="format-features">
                {format.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-check">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

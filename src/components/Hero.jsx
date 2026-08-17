import React from 'react';
import { ShieldCheck, FileCheck, Map, SearchCheck } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero-background"></div>
      <div className="container hero-container">
        
        <div className="hero-content">
          <div className="badge">
            <ShieldCheck size={16} />
            <span>GLOBAL PHARMACEUTICAL REGULATORY AFFAIRS & DOSSIER COMPILATION</span>
          </div>
          
          <h1 className="hero-title">
            Accelerating Global Market Access with Flawless Dossier Compilation & Regulatory Compliance.
          </h1>
          
          <p className="hero-subtitle">
            End-to-end regulatory submission support, CTD/ACTD/eCTD authoring, DMF filings, and BE studies tailored for ROW, Emerging, and Semi-Regulated Global Markets.
          </p>
          
          <div className="hero-cta-group">
            <a href="#contact" className="btn btn-primary btn-large">File a Dossier Request</a>
            <a href="#services" className="btn btn-secondary btn-large">Explore Regulatory Services</a>
          </div>
        </div>
      </div>

      <div className="container metrics-wrapper">
        <div className="metrics-bar glass-panel">
          <div className="metric-item">
            <div className="metric-icon"><Map size={24} /></div>
            <div className="metric-text">
              <strong>10+ Global</strong>
              <span>Regulatory Regions Covered</span>
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-icon"><FileCheck size={24} /></div>
            <div className="metric-text">
              <strong>CTD / ACTD / eCTD</strong>
              <span>Standard Formats</span>
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-icon"><SearchCheck size={24} /></div>
            <div className="metric-text">
              <strong>Full DMF & BE Study</strong>
              <span>Open & Closed Support</span>
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-icon"><ShieldCheck size={24} /></div>
            <div className="metric-text">
              <strong>100% Tailored</strong>
              <span>Country-Specific Compliance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

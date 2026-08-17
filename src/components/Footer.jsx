import React from 'react';
import { ShieldAlert } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-col company-info">
            <div className="footer-logo">
              <ShieldAlert className="logo-icon" size={24} />
              <span className="logo-text">Bellashri Dossier</span>
            </div>
            <p className="company-desc">
              A premier pharmaceutical regulatory affairs consultancy specializing in global dossier drafting, compilation, and market authorization submissions.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#markets">Global Markets</a></li>
              <li><a href="#services">Regulatory Services</a></li>
              <li><a href="#contact">Contact Support</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Regulatory Capabilities</h4>
            <ul>
              <li><a href="#formats">CTD & eCTD Compilation</a></li>
              <li><a href="#formats">ACTD Submissions</a></li>
              <li><a href="#services">Drug Master Files (DMF)</a></li>
              <li><a href="#services">BE Study Support</a></li>
            </ul>
          </div>

          <div className="footer-col legal-notice">
            <h4>Confidentiality Notice</h4>
            <p>
              We operate under strict Non-Disclosure Agreements (NDA). All client data, product formulations, and strategic submissions are strictly protected and highly confidential.
            </p>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bellashri Dossier Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

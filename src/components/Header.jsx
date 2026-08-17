import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          <div className="logo-image-container">
            <img src="/logo.png" alt="Bellashri Logo" className="logo-image" />
          </div>
          <div className="logo-text-wrapper">
            <span className="logo-text-primary">BELLASHRI</span>
            <span className="logo-text-secondary">DOSSIER SERVICES</span>
          </div>
        </a>
        
        <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-links">
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a></li>
            <li><a href="#markets" onClick={() => setMobileMenuOpen(false)}>Global Markets</a></li>
            <li><a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
            <li><a href="#dosage" onClick={() => setMobileMenuOpen(false)}>Dosage Forms</a></li>
            <li><a href="#formats" onClick={() => setMobileMenuOpen(false)}>Filing Support</a></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <a href="#contact" className="btn btn-primary cta-btn">File a Dossier</a>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}

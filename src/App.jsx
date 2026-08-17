import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GlobalFootprint from './components/GlobalFootprint';
import CoreServices from './components/CoreServices';
import DosageForms from './components/DosageForms';
import TechnicalFormats from './components/TechnicalFormats';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GlobalFootprint />
        <CoreServices />
        <DosageForms />
        <TechnicalFormats />
        <LeadCapture />
      </main>
      <Footer />
    </>
  );
}

export default App;

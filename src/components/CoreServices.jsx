import React from 'react';
import { FileText, Database, FlaskConical, MessageSquareHeart, FileCheck, BadgeCheck } from 'lucide-react';
import './CoreServices.css';

const services = [
  {
    icon: <FileText size={32} />,
    title: 'Dossier Drafting & Compilation',
    description: 'Turnkey authoring for CTD (Common Technical Document), ACTD (ASEAN), and eCTD. Modules 1 through 5 compilation with country-specific adaptation.'
  },
  {
    icon: <Database size={32} />,
    title: 'Drug Master Files (DMF) Support',
    description: 'Complete compilation and review of Open Part (Applicant’s Part) and Closed Part (Restricted Part) for API registration globally.'
  },
  {
    icon: <FlaskConical size={32} />,
    title: 'Bioequivalence (BE) & Clinical Study',
    description: 'Protocol review, documentation, study report evaluation, and regulatory summary compilation for flawless submissions.'
  },
  {
    icon: <MessageSquareHeart size={32} />,
    title: 'Regulatory Strategy & Query Handling',
    description: 'Deficiencies response management, post-submission MOH queries resolution, and complete lifecycle maintenance.'
  },
  {
    icon: <FileCheck size={32} />,
    title: 'CDSCO & Export Approvals',
    description: 'End-to-end management of CDSCO Approvals (NOC for Export), resolving CDSCO queries, and COPP approvals via ONDLS portals.'
  },
  {
    icon: <BadgeCheck size={32} />,
    title: 'National Licensing & Registrations',
    description: 'Comprehensive support for DGFT, Free Sale Certificates (FSC), and FSSAI registrations.'
  }
];

export default function CoreServices() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Core Services & Capabilities</h2>
          <p className="section-subtitle">Specialized regulatory capabilities engineered for precision and global compliance.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <a href="#contact" className="service-link">Learn more →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

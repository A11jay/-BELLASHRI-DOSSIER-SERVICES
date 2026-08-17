import React from 'react';
import { Pill, FlaskRound, Syringe, Bandage, Sparkles, Leaf } from 'lucide-react';
import './DosageForms.css';

const forms = [
  { icon: <Pill size={36} />, title: 'Tablets & Solid Orals', class: 'bento-1' },
  { icon: <FlaskRound size={36} />, title: 'Capsules & Liquid Orals', subtitle: '(Syrups & Suspensions)', class: 'bento-2' },
  { icon: <Syringe size={36} />, title: 'Sterile Injectables & Lyophilized Vials', class: 'bento-3' },
  { icon: <Bandage size={36} />, title: 'Topical Formulations', subtitle: '(Ointments, Creams & Gels)', class: 'bento-4' },
  { icon: <Sparkles size={36} />, title: 'Cosmeceuticals', subtitle: '& Specialized Healthcare', class: 'bento-5' },
  { icon: <Leaf size={36} />, title: 'Nutraceuticals', subtitle: '& Merchant Consumer Products', class: 'bento-6' }
];

export default function DosageForms() {
  return (
    <section id="dosage" className="section dosage-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Dosage Forms & Product Spectrum</h2>
          <p className="section-subtitle">Extensive regulatory expertise across a diverse range of pharmaceutical formulations.</p>
        </div>

        <div className="bento-grid">
          {forms.map((form, index) => (
            <div key={index} className={`bento-item ${form.class}`}>
              <div className="bento-icon">{form.icon}</div>
              <h3 className="bento-title">{form.title}</h3>
              {form.subtitle && <span className="bento-subtitle">{form.subtitle}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

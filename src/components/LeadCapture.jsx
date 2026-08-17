import React, { useState } from 'react';
import { MapPin, Phone, Mail, ShieldAlert, MessageCircle } from 'lucide-react';
import './LeadCapture.css';

export default function LeadCapture() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    regions: ['MENA'],
    form: '',
    support: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const text = `*New Dossier Inquiry*%0A%0A*Name:* ${formData.name}%0A*Company:* ${formData.company}%0A*Email:* ${formData.email}%0A*Target Region(s):* ${formData.regions.join(', ')}%0A*Product Form:* ${formData.form}%0A*Type of Support:* ${formData.support}%0A*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919258559306?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="section lead-section">
      <div className="container">
        <div className="lead-wrapper">
          
          <div className="lead-info">
            <h2 className="lead-title">Request a Dossier Consultation</h2>
            <p className="lead-subtitle">
              Connect with our regulatory affairs experts to discuss your upcoming submissions, compile a tailored dossier, or resolve Health Authority queries.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <MapPin className="contact-icon" size={24} />
                <div>
                  <strong>Bellashri Dossier Services</strong>
                  <p>Lane No. 1, Sarthi Vihar, Ganga Vihar,<br/>Rajeev Nagar, Dehradun – 248001,<br/>Uttarakhand, India.</p>
                </div>
              </div>
              
              <div className="contact-item">
                <Phone className="contact-icon" size={24} />
                <div>
                  <strong>Direct Line</strong>
                  <p><a href="tel:+919258559306">+91 92585 59306</a></p>
                </div>
              </div>
              
              <div className="contact-item">
                <Mail className="contact-icon" size={24} />
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:info.bellashri@gmail.com">info.bellashri@gmail.com</a></p>
                </div>
              </div>
            </div>

            <div className="sla-guarantee glass-panel">
              <ShieldAlert size={32} className="sla-icon" />
              <div>
                <strong>Response SLA Guarantee</strong>
                <p>Guaranteed confidentiality & initial regulatory review within 24–48 hours.</p>
              </div>
            </div>
          </div>

          <div className="lead-form-wrapper">
            <form className="lead-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Dossier Inquiry Form</h3>
              
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Dr. John Doe" required />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Company / Pharma Enterprise</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" required />
                </div>
              </div>

              <div className="form-group">
                <label>Target Region(s)</label>
                <div className="region-pills">
                  {['Africa', 'ASEAN', 'CIS', 'LATAM', 'MENA', 'EU/UK'].map(region => (
                    <button 
                      type="button" 
                      key={region}
                      className={`region-pill ${formData.regions.includes(region) ? 'active' : ''}`}
                      onClick={() => {
                        setFormData(prev => ({
                          ...prev,
                          regions: prev.regions.includes(region) 
                            ? prev.regions.filter(r => r !== region)
                            : [...prev.regions, region]
                        }))
                      }}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Product Dosage Form</label>
                  <select name="form" value={formData.form} onChange={handleChange} required>
                    <option value="">Select form...</option>
                    <option value="Solid Orals">Tablets & Solid Orals</option>
                    <option value="Liquid Orals">Capsules & Liquid Orals</option>
                    <option value="Injectables">Sterile Injectables</option>
                    <option value="Topicals">Topical Formulations</option>
                    <option value="Other">Other (Specify in message)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Type of Support</label>
                  <select name="support" value={formData.support} onChange={handleChange} required>
                    <option value="">Select support...</option>
                    <option value="CTD">CTD Compilation</option>
                    <option value="ACTD">ACTD Compilation</option>
                    <option value="eCTD">eCTD Authoring</option>
                    <option value="DMF">DMF (Open & Closed)</option>
                    <option value="BE">BE Study Support</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message / Specific Requirements</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Briefly describe your regulatory requirement..." required></textarea>
              </div>

              <button type="submit" className="btn btn-whatsapp submit-btn">
                <MessageCircle size={20} className="whatsapp-icon" />
                Send via WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

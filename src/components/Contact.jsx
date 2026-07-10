import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle, MapPin, ExternalLink, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './Contact.css';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorText('');

    try {
      const { data, error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        }
      ]);

      if (error) {
        throw new Error(error.message || 'Error saving message');
      }

      setFormSubmitted(true);
    } catch (err) {
      console.error("Contact Form error:", err);
      setErrorText(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactList = [
    { name: "Dr. Deepak Sharma", role: "Faculty Coordinator", detail: "dsharma7309@gmail.com", type: "email" },
    { name: "Ramji Porwal", role: "Founding President", detail: "+91 7017363090", type: "phone" },
    { name: "Samarth Gupta", role: "Vice President", detail: "+91 7275584103", type: "phone" },
    { name: "Devananda SreeKumar", role: "Secretary", detail: "+91 8138060110", type: "phone" }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <span className="section-badge">Reach Out</span>
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have an industry project to collaborate on? Want to invite us for guest lectures? Or just want to ask about our agenda? Let us know.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Info / Address */}
        <div className="contact-info-cards">
          <div className="info-card glass-card">
            <h3 className="info-card-title">Administrative Contacts</h3>
            <div className="info-lead-contacts-list">
              {contactList.map((contact, idx) => (
                <div key={idx} className="info-lead-row">
                  <div className="info-lead-meta">
                    <span className="info-lead-name">{contact.name}</span>
                    <span className="info-lead-role">{contact.role}</span>
                  </div>
                  <div className="info-lead-action">
                    {contact.type === 'phone' ? (
                      <a href={`tel:${contact.detail}`} className="info-link-btn">
                        <Phone size={14} /> {contact.detail}
                      </a>
                    ) : (
                      <a href={`mailto:${contact.detail}`} className="info-link-btn">
                        <Mail size={14} /> Email
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="info-card glass-card">
            <h3 className="info-card-title">Club Location</h3>
            <div className="location-row">
              <MapPin className="location-icon" size={20} />
              <div className="location-meta">
                <span className="loc-label">School of Engineering</span>
                <span className="loc-address">Jawaharlal Nehru University (JNU), New Delhi, 110067, India</span>
              </div>
            </div>
            <div className="location-row" style={{ marginTop: '16px' }}>
              <Calendar className="location-icon" size={20} />
              <div className="location-meta">
                <span className="loc-label">Recruitments Schedule</span>
                <span className="loc-address">Intake active each spring. Check recruitment section above to apply.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Input form */}
        <div className="contact-form-card glass-card">
          {formSubmitted ? (
            <div className="success-outcome" style={{ padding: '40px 0' }}>
              <CheckCircle size={56} className="success-icon animate-float" />
              <h3 className="success-title">Message Transmitted!</h3>
              <p className="success-text">
                Your message has been processed successfully. A representative from the MC² board will get back to you shortly at the email you provided.
              </p>
              <button className="btn btn-secondary" onClick={() => setFormSubmitted(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="contact-feedback-form">
              <h3 className="form-header-title">Send a Message</h3>
              
              {errorText && <div className="form-error-toast">{errorText}</div>}
              
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className="form-input"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  className="form-input"
                  placeholder="e.g. Corporate Project Proposal"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Specify details here..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'sending message...' : <>Send Message <Send size={15} /></>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { ClipboardList, MessageSquareCheck, UserCheck, HelpCircle, ChevronDown, Sparkles, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './Recruitment.css';

export default function Recruitment() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    year_of_study: '1st Year',
    department: 'Consulting',
    why_join: '',
    strengths: ''
  });

  const [activeFaq, setActiveFaq] = useState(null);

  const steps = [
    { num: 1, label: "Form Screen", icon: <ClipboardList size={18} /> },
    { num: 2, label: "Interview Round", icon: <MessageSquareCheck size={18} /> },
    { num: 3, label: "Final Selection", icon: <UserCheck size={18} /> }
  ];

  const faqs = [
    {
      q: "Who can join MC² Management & Consulting Club?",
      a: "Recruitments are open to all students of the School of Engineering, JNU across all departments and academic years. We welcome beginners—passion and diligence are prioritized over experience."
    },
    {
      q: "Do I need prior consulting or business experience?",
      a: "Not at all. We provide comprehensive guidance, training bootcamps (like Think to Thrive), workshop sessions, slide configurations, and problem framework resources. You just need to bring logical aptitude and a willingness to participate."
    },
    {
      q: "What is the recruitment selection timeline?",
      a: "Once applications are submitted, our selection committee screens submissions. Shortlisted candidates are invited for a brief online or offline interview focusing on logical puzzles and communication. Final outcomes are announced within a week."
    },
    {
      q: "What is the expected time commitment?",
      a: "Typically 3-5 hours per week. This includes general board meetings, active project team brainstorms, and attending workshops or event planning sessions."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorText('');

    try {
      const { data, error } = await supabase.from('applicants').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          year_of_study: formData.year_of_study,
          department: formData.department,
          why_join: formData.why_join,
          strengths: formData.strengths
        }
      ]);

      if (error) {
        throw new Error(error.message || 'Form submission failed');
      }

      setFormSubmitted(true);
    } catch (err) {
      console.error("Submission Error:", err);
      setErrorText(err.message || 'An error occurred while saving your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section id="recruitment" className="rec-section">
      <div className="section-header">
        <span className="section-badge">Join the Club</span>
        <h2 className="section-title">Apply For MC²</h2>
        <p className="section-subtitle">
          Ready to bridge the theoretical classroom with active industry advisory? Fill out the recruitment form below.
        </p>
      </div>

      {/* Steps Pipeline */}
      <div className="steps-pipeline glass-card">
        <div className="pipeline-line"></div>
        {steps.map((st) => (
          <div key={st.num} className="pipeline-step">
            <div className="step-icon-wrap">
              {st.icon}
            </div>
            <div className="step-number">Step 0{st.num}</div>
            <div className="step-label">{st.label}</div>
          </div>
        ))}
      </div>

      <div className="rec-grid">
        {/* Application Form */}
        <div className="form-container-card glass-card">
          {formSubmitted ? (
            <div className="success-outcome">
              <CheckCircle size={56} className="success-icon animate-float" />
              <h3 className="success-title">Application Submitted!</h3>
              <p className="success-text">
                Thank you for applying to MC². Your application has been logged successfully {supabase.isMock ? "(locally)" : "(Supabase)"}. Our core board will evaluate your responses and email you about interview schedules.
              </p>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    year_of_study: '1st Year',
                    department: 'Consulting',
                    why_join: '',
                    strengths: ''
                  });
                }}
              >
                Submit New Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="signup-form">
              <h3 className="form-header-title">Candidate Intake Form</h3>
              
              {errorText && <div className="form-error-toast">{errorText}</div>}
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="e.g. ramji20_soe@jnu.ac.in"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="year_of_study">Year of Study</label>
                  <select
                    id="year_of_study"
                    name="year_of_study"
                    className="form-select"
                    value={formData.year_of_study}
                    onChange={handleInputChange}
                  >
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year (Sophomore)</option>
                    <option value="3rd Year">3rd Year (Junior)</option>
                    <option value="4th Year">4th Year (Senior)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="department">Preferred Primary Department</label>
                <select
                  id="department"
                  name="department"
                  className="form-select"
                  value={formData.department}
                  onChange={handleInputChange}
                >
                  <option value="Consulting">Consulting Division</option>
                  <option value="AI & Technology">AI & Technology</option>
                  <option value="Operations">Operations</option>
                  <option value="Events">Events Management</option>
                  <option value="Marketing">Marketing & Communication</option>
                  <option value="Design">Visual Design</option>
                  <option value="Research">Research & Market Intelligence</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="why_join">Why do you want to join MC²?</label>
                <textarea
                  id="why_join"
                  name="why_join"
                  className="form-textarea"
                  placeholder="Explain why this club is the right platform for your career aspirations."
                  value={formData.why_join}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="strengths">Highlight your strengths, skills or past experience</label>
                <textarea
                  id="strengths"
                  name="strengths"
                  className="form-textarea"
                  placeholder="Mention coding, presentation, management or leadership experiences you've had."
                  value={formData.strengths}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'submitting proposal...' : <>Submit Application <Send size={15} /></>}
              </button>
            </form>
          )}
        </div>

        {/* Collapsible FAQs */}
        <div className="faq-container-box">
          <div className="faq-decor-card glass-card">
            <HelpCircle className="faq-main-icon" size={28} />
            <h3 className="faq-header-title">Recruitment FAQs</h3>
            <p className="faq-desc-label">Answers to frequently asked questions regarding our applications, interviews and year calendar.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item glass-card ${activeFaq === index ? 'expanded' : ''}`}
                onClick={() => handleToggleFaq(index)}
              >
                <div className="faq-question-row">
                  <span className="faq-question">{faq.q}</span>
                  <ChevronDown className="faq-arrow" size={18} />
                </div>
                <div className="faq-answer-row">
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

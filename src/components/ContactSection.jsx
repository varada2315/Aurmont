import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    if (formState.name && formState.email && formState.message) {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="section contact" id="contact">
      <div className="global-container">
        <div className="contact-grid">
          {/* Left panel */}
          <div>
            <div className="small-text menu-label" style={{ color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '12px' }}>
              Get In Touch
            </div>
            <h2 className="heading-2" style={{ marginBottom: '24px' }}>
              Need some assistance? Let us know.
            </h2>
            <p className="regular-text" style={{ maxWidth: '440px' }}>
              Fill the form to initiate a conversation, whether it's for global sourcing, trade support, or commercial negotiations. We respond within 24 hours.
            </p>
          </div>

          {/* Right panel - Form */}
          <div>
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Your name"
                  value={formState.name}
                  onChange={handleChange}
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
                  placeholder="name@domain.com"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject Requirement</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  placeholder="e.g. Global Sourcing, Supplier Verification"
                  value={formState.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="How can we help you?"
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="button-item w-variant-27456ebc-3259-a772-68d3-b7bb3d288474" style={{ width: '100%', marginTop: '10px' }}>
                Submit Request
              </button>
            </form>

            {/* Success and Error messages */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '20px',
                  padding: '16px',
                  backgroundColor: '#e6f4ea',
                  color: '#137333',
                  borderRadius: '4px',
                  border: '1px solid #c4eed0',
                  fontSize: '15px',
                  fontWeight: 500
                }}
              >
                Thank you! Your Quote Request Has Been Received. Utkarsh Bansal will get back to you shortly.
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '20px',
                  padding: '16px',
                  backgroundColor: '#fce8e6',
                  color: '#c5221f',
                  borderRadius: '4px',
                  border: '1px solid #fad2cf',
                  fontSize: '15px',
                  fontWeight: 500
                }}
              >
                Oops! Something went wrong while submitting the form.
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

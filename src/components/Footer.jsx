import React from 'react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="global-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="28" height="28">
                <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="none" stroke="var(--color-orange)" strokeWidth="6" />
                <path d="M35 70 L50 25 L65 70" fill="none" stroke="var(--color-cream)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M50 45 L65 45 C75 45, 75 25, 65 25 L50 25" fill="none" stroke="var(--color-orange)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontWeight: 800, fontSize: '22px', letterSpacing: '-0.02em', color: 'var(--color-cream)', textTransform: 'uppercase' }}>
                Aurmont Partners
              </span>
            </div>
            <p>Our work is flexible regarding your needs</p>
            <a href="#contact" className="button-item w-variant-27456ebc-3259-a772-68d3-b7bb3d288474">
              Get a Quote
            </a>
          </div>

          <div className="footer-links-grid">
            <div>
              <div className="footer-nav-title">Quick Links</div>
              <div className="footer-nav-links">
                <a href="#services" className="footer-nav-link">Services</a>
                <a href="#industry" className="footer-nav-link">Industry</a>
                <a href="#process" className="footer-nav-link">Process</a>
                <a href="#testimonials" className="footer-nav-link">Testimonials</a>
              </div>
            </div>

            <div>
              <div className="footer-nav-title">Menu Pages</div>
              <div className="footer-nav-links">
                <a href="/" className="footer-nav-link">Home</a>
                <a href="#about" className="footer-nav-link">About Us</a>
                <a href="#faq" className="footer-nav-link">FAQs</a>
                <a href="#contact" className="footer-nav-link">Contact</a>
              </div>
            </div>

            <div>
              <div className="footer-nav-title">Utility Pages</div>
              <div className="footer-nav-links">
                <span className="footer-nav-link" style={{ cursor: 'default' }}>Style Guide</span>
                <span className="footer-nav-link" style={{ cursor: 'default' }}>License</span>
                <span className="footer-nav-link" style={{ cursor: 'default' }}>Changelog</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            2026 © Aurmont Partners. All rights reserved. | Contact: Utkarsh Bansal (+91 95996 46457)
          </div>
          <div className="footer-socials">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="footer-social-link">Instagram</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="footer-social-link">LinkedIn</a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="footer-social-link">YouTube</a>
          </div>
          <div>
            <a href="#top" onClick={scrollToTop} className="secondary-button" style={{ color: 'var(--color-cream)' }}>
              Back To Top <i className="ph ph-arrow-up" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

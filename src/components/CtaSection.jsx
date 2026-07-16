import React from 'react';

export default function CtaSection() {
  return (
    <section className="cta-section">
      {/* Background Loop Video */}
      <div className="cta-video" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
        <video autoPlay loop muted playsInline poster="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698fd305e9658346d5b521c1_cta%20video%20compressed_poster.0000000.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
          <source src="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698fd305e9658346d5b521c1_cta%20video%20compressed_mp4.mp4" type="video/mp4" />
          <source src="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698fd305e9658346d5b521c1_cta%20video%20compressed_webm.webm" type="video/webm" />
        </video>
      </div>

      {/* Dark overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(27, 25, 23, 0.65)', zIndex: 1 }} />

      <div className="global-container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="cta-content-wrap">
          <div className="small-text menu-label" style={{ color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
            Start Sourcing
          </div>
          <h1 className="heading-1" style={{ color: 'var(--color-cream)' }}>
            Your Products Effortlessly
          </h1>
          <p>
            Your business deserves global procurement that scales with you. Let Aurmont Partners streamline your global sourcing operations so you can focus on growth.
          </p>
          <div className="cta-buttons">
            <a href="#contact" className="button-item w-variant-27456ebc-3259-a772-68d3-b7bb3d288474">
              Start Sourcing Journey
            </a>
            <a href="#contact" className="button-item" style={{ backgroundColor: 'transparent', borderColor: 'var(--color-cream)', color: 'var(--color-cream)' }}>
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

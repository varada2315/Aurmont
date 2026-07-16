import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const imageReveal = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="section about" id="about">
      <div className="global-container">
        <div className="about-grid">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="about-content"
          >
            <div className="small-text menu-label" style={{ color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '12px' }}>
              About Aurmont
            </div>
            <h2 className="heading-2" style={{ marginBottom: '32px' }}>
              We’re available across the globe
            </h2>
            <h3 className="heading-3" style={{ fontSize: '24px', marginBottom: '16px' }}>
              About Aurmont Partners
            </h3>
            <p className="regular-text" style={{ marginBottom: '16px' }}>
              Aurmont Partners works alongside businesses as a strategic procurement and trade partner, helping them source products globally, negotiate better commercial terms, verify suppliers, and simplify cross-border trade.
            </p>
            <p className="regular-text" style={{ marginBottom: '32px' }}>
              Think of us as a strategic partner combining global procurement, international trade advisory, strategic sourcing, import & export facilitation, and supplier verification. We help businesses make better sourcing decisions and execute international trade more efficiently. We are not a marketplace, freight forwarder, or manufacturer.
            </p>
            <a href="#contact" className="button-item">
              Start Sourcing
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageReveal}
            className="about-image-wrap"
          >
            <img
              src="https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d3810de61fa88e0462987_Modern%20Warehouse%20with%20Forklift.avif"
              alt="Modern Warehouse with Forklift"
              className="about-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const titleWordVariants = {
    hidden: { y: '100%' },
    visible: {
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        delay: 0.6
      }
    }
  };

  return (
    <section className="hero-section" id="top">
      {/* Loop Background Video */}
      <div className="hero-video">
        <video autoPlay loop muted playsInline poster="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698adc5dfc4ac853a2945bbb_Hero%20Video%20Compress_poster.0000000.jpg">
          <source src="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698adc5dfc4ac853a2945bbb_Hero%20Video%20Compress_mp4.mp4" type="video/mp4" />
          <source src="https://cdn.prod.website-files.com/698a8accb40231cd37243564%2F698adc5dfc4ac853a2945bbb_Hero%20Video%20Compress_webm.webm" type="video/webm" />
        </video>
      </div>

      {/* Dim Overlay */}
      <div className="hero-overlay" />

      {/* Content Container */}
      <div className="global-container" style={{ height: '100%' }}>
        <div className="hero-content-wrap">
          <motion.div
            className="hero-heading-wrap"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="hero-heading-line">
              <motion.h1 className="heading-1 hero" variants={titleWordVariants}>
                YOUR STRATEGIC
              </motion.h1>
            </div>
            <div className="hero-heading-line">
              <motion.h1 className="heading-1 hero" variants={titleWordVariants}>
                PARTNER IN
              </motion.h1>
            </div>
            <div className="hero-heading-line">
              <motion.h1 className="heading-1 hero" variants={titleWordVariants}>
                <em className="italic-custom">GLOBAL</em> PROCUREMENT
              </motion.h1>
            </div>
          </motion.div>

          <motion.div
            className="hero-bottom-grid"
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
          >
            <div className="scroll-indicator">
              [ Scroll Down ]
            </div>
            <div className="hero-subtext-block">
              <p>
                International trade isn’t just about finding suppliers. It’s about finding the right partners, managing risk, ensuring quality, and executing every transaction with precision.
              </p>
              <a href="#contact" className="button-item">
                Start Sourcing Journey
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

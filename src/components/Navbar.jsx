import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  // Scroll effect to hide navbar on scroll down, show on scroll up, and track top state
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 50);

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY) {
          setHidden(true); // scrolling down
        } else {
          setHidden(false); // scrolling up
        }
      } else {
        setHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    // Prevent scrolling when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  const menuVariants = {
    closed: {
      y: '-100%',
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1]
      }
    },
    open: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1]
      }
    }
  };

  const navLinksVariants = {
    closed: {},
    open: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const linkVariants = {
    closed: { y: 30, opacity: 0 },
    open: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <>
      <motion.section
        className={`fixed-navbar ${isAtTop ? 'at-top' : ''}`}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="global-container navigation">
          <div className="nav-container">
            <div className="left-nav">
              <a href="/" className="home-link" onClick={closeMenu}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="28" height="28" style={{ marginRight: '10px' }} className="brand-logo-svg">
                  <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="none" stroke="var(--logo-accent, #c95027)" strokeWidth="6" />
                  <path d="M35 70 L50 25 L65 70" fill="none" stroke="var(--logo-primary, #1b1917)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M50 45 L65 45 C75 45, 75 25, 65 25 L50 25" fill="none" stroke="var(--logo-accent, #c95027)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="logo-text" style={{ fontWeight: 800, fontSize: '20px', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
                  Aurmont Partners
                </span>
              </a>
              <ul className="nav-menu-desktop" style={{ margin: 0, padding: 0 }}>
                <li><a href="#services" className="nav-link-desktop">Services</a></li>
                <li><a href="#industry" className="nav-link-desktop">Industry</a></li>
                <li><a href="#testimonials" className="nav-link-desktop">Testimonials</a></li>
                <li><a href="#contact" className="nav-link-desktop">Contact</a></li>
              </ul>
            </div>

            <div className="nav-button-container">
              <a href="#contact" className="button-item w-variant-27456ebc-3259-a772-68d3-b7bb3d288474" style={{ display: 'inline-block' }}>
                Get a Quote
              </a>
              <button className="menu-trigger" onClick={toggleMenu} aria-label="Toggle navigation menu">
                <motion.div
                  className="menu-trigger-line"
                  animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                />
                <motion.div
                  className="menu-trigger-line"
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                />
                <motion.div
                  className="menu-trigger-line"
                  animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="menu-overlay"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
          >
            {/* Header row with logo and dedicated close button */}
            <div className="menu-overlay-header">
              <span className="logo-text" style={{ fontWeight: 800, fontSize: '20px', letterSpacing: '-0.03em', color: 'var(--color-black)', textTransform: 'uppercase' }}>
                Aurmont Partners
              </span>
              <button className="menu-close-btn" onClick={closeMenu} aria-label="Close menu">
                <i className="ph ph-x" style={{ fontSize: '24px' }} />
              </button>
            </div>

            <div className="menu-overlay-container-simple">
              <motion.div className="menu-col-links-simple" variants={navLinksVariants}>
                <motion.a href="/" className="menu-col-link-simple" variants={linkVariants} onClick={closeMenu}>Home</motion.a>
                <motion.a href="#services" className="menu-col-link-simple" variants={linkVariants} onClick={closeMenu}>Services</motion.a>
                <motion.a href="#industry" className="menu-col-link-simple" variants={linkVariants} onClick={closeMenu}>Industry</motion.a>
                <motion.a href="#testimonials" className="menu-col-link-simple" variants={linkVariants} onClick={closeMenu}>Testimonials</motion.a>
                <motion.a href="#contact" className="menu-col-link-simple" variants={linkVariants} onClick={closeMenu}>Contact</motion.a>
                <motion.a href="#contact" className="button-item mobile-menu-quote-btn" variants={linkVariants} onClick={closeMenu}>Get a Quote</motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

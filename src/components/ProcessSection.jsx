import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const steps = [
  {
    title: "Understand Your Requirements",
    desc: "We begin by understanding your specific product requirements, quality standards, targets, and delivery timelines.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d59af54fc541dc5e60ccd_Office%20Discussion%20Scene.avif"
  },
  {
    title: "Identify Qualified Suppliers",
    desc: "We leverage our global networks to source and identify qualified suppliers matching your needs.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d5db16861efbbaed6baf2_Highway%20Semi-Truck%20Scene.avif"
  },
  {
    title: "Evaluate & Verify",
    desc: "We evaluate and verify supplier credentials, facilities, production capacities, and commercial risk.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d5db1cd3628959bd9e912_Urban%20Commute%20in%20Soft%20Light.avif"
  },
  {
    title: "Negotiate Commercial Terms",
    desc: "We negotiate commercial pricing, contracts, logistics arrangements, and payment safeguards.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d5db113351d2764e5c8bd_Delivery%20Interaction%20Scene.avif"
  },
  {
    title: "Coordinate Production & Logistics",
    desc: "Our team coordinates production tracking and logistics operations to ensure safe transport.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d59af54fc541dc5e60ccd_Office%20Discussion%20Scene.avif"
  },
  {
    title: "Support Successful Delivery",
    desc: "We monitor transport status and support successful customs clearance and delivery execution.",
    img: "https://cdn.prod.website-files.com/698a8accb40231cd37243564/698d5db1cd3628959bd9e912_Urban%20Commute%20in%20Soft%20Light.avif"
  }
];

export default function ProcessSection() {
  const containerRef = useRef(null);
  const scrollProgress = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const mobile = window.innerWidth <= 991;
      setIsMobile(mobile);

      if (mobile) {
        scrollProgress.set(1.0);
        return;
      }

      if (!containerRef.current) return;

      // 1. Calculate which card is closest to the vertical center of the screen
      const cards = containerRef.current.querySelectorAll('.item-card-process');
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = idx;
        }
      });
      setActiveIndex(closestIndex);

      // 2. Calculate the progress of the growing vertical timeline line
      const containerRect = containerRef.current.getBoundingClientRect();
      const timelineHeight = containerRect.height - 200; // Offset bottom padding
      const stickyOffset = 140;

      const progress = (stickyOffset - containerRect.top) / timelineHeight;
      const clamped = Math.max(0, Math.min(1, progress));
      scrollProgress.set(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    // Initial run
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollProgress]);

  return (
    <section className="section process" id="process">
      <div className="global-container">
        <div className="process-wrap">
          {/* Header */}
          <div className="process-header">
            <div className="main-header process">
              <div className="sub-title-pill-left">
                <div className="dot" />
                <span className="sub-text label">Our Process</span>
              </div>
              <h2 className="heading-2 process">
                Structured process from start to finish
              </h2>
            </div>
            <div className="description-wrap">
              <p className="regular-text process-text">
                Helping businesses make better sourcing decisions and execute international trade more efficiently.
              </p>
            </div>
          </div>

          {/* Interactive Layout: Left Content Scrolls, Right Image sticks */}
          <div className="process-interactive-layout">
            {/* Left Side: Cards and vertical line indicator */}
            <div className="process-items" ref={containerRef}>
              <div className="line-indicator">
                <motion.div
                  className="line-indicator-move"
                  style={{ scaleY: scrollProgress }}
                />
              </div>
              <div className="item-container">
                {steps.map((step, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={index}
                      className={`item-card-process ${isActive && !isMobile ? 'active' : ''}`}
                    >
                      <div className="process-number">
                        <div className="number-block">
                          <div className="item-number">{index + 1}</div>
                        </div>
                      </div>
                      <div className="process-item">
                        <h3 className="heading-5 the-process">
                          {step.title}
                        </h3>
                        <p className="regular-text procedure-text">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Sticky Images wrap */}
            <div className="image-items-sticky-wrap">
              <div className="image-items">
                {steps.map((step, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <img
                      key={index}
                      src={step.img}
                      alt={step.title}
                      className={`process-image-item ${isActive ? 'active' : ''}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

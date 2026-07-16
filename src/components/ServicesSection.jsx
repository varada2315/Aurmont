import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const services = [
  {
    title: "Global Sourcing",
    desc: "Aurmont helps source products globally, building structured supplier networks and managing risk with precision.",
    img: "https://cdn.prod.website-files.com/698fdf6419dfe221e562fee4/69a510d68b21610e3eb94fde_pexels-tiger-lily-4483859.webp"
  },
  {
    title: "Procurement Strategy",
    desc: "We coordinate sourcing and procurement strategies to negotiate better commercial terms and streamline operations.",
    img: "https://cdn.prod.website-files.com/698fdf6419dfe221e562fee4/69a511e9704175852f7c06c4_pexels-alban-mehmeti-184979123-13682891.webp"
  },
  {
    title: "Supplier Verification",
    desc: "Our verification process audits supplier credentials and delivers essential market intelligence data to reduce risk.",
    img: "https://cdn.prod.website-files.com/698fdf6419dfe221e562fee4/69929b1f8bccea76df638f89_Modern%20Logistics%20Hub.webp"
  },
  {
    title: "Import & Export Advisory",
    desc: "We simplify cross-border trade transactions, customs clearance compliance, and provide trade representation.",
    img: "https://cdn.prod.website-files.com/698fdf6419dfe221e562fee4/69929737ced8162250f1aac7_Warehouse%20Worker%20Focused.webp"
  }
];

function ServiceListCard({ service, index, scrollProgress }) {
  let y;
  if (index === 0) {
    y = useTransform(scrollProgress, [0.05, 0.28], ["0%", "-100%"]);
  } else if (index === 1) {
    y = useTransform(scrollProgress, [0.38, 0.61], ["0%", "-100%"]);
  } else if (index === 2) {
    y = useTransform(scrollProgress, [0.71, 0.94], ["0%", "-100%"]);
  } else {
    y = "0%";
  }

  const zIndex = 4 - index;

  return (
    <motion.div
      className={`service-list-wrap v-${index + 1}`}
      style={{ y, zIndex }}
    >
      <div className="service-item">
        <img
          src={service.img}
          alt={service.title}
          className="service-cover"
          loading="lazy"
        />
        <div className="overlay-block" />
        <a href="#contact" className="service-link">
          <div className="service-block">
            <div className="service-item-description">
              <div className="service-number">
                <div className="large-text service">/ 0</div>
                <div className="large-text service">{index + 1}</div>
              </div>
              <div className="service-item-title">
                <div className="dot" />
                <div className="sub-text service">{service.title}</div>
              </div>
            </div>
            <div className="service-item-details">
              <p>{service.desc}</p>
            </div>
          </div>
        </a>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const containerRef = useRef(null);
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const navbarOffset = 80;
      const stickyHeight = window.innerHeight - navbarOffset;
      const totalScrollable = rect.height - stickyHeight;
      if (totalScrollable <= 0) return;

      const progress = (navbarOffset - rect.top) / totalScrollable;
      const clamped = Math.max(0, Math.min(1, progress));
      scrollProgress.set(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    // Run initial computation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollProgress]);

  return (
    <section className="section services" id="services">
      <div className="global-container">
        <div className="services-header-centered">
          <div className="sub-title-pill">
            <div className="dot" />
            <span className="sub-text label">What We Do</span>
          </div>
          <h2 className="heading-2 white-text-centered">
            Sourcing & procurement services
          </h2>
        </div>

        {/* Scrollable Sticky Container Track */}
        <div className="service-sticky-wrap" ref={containerRef}>
          <div className="services-collection">
            {services.map((service, index) => (
              <ServiceListCard
                key={index}
                service={service}
                index={index}
                scrollProgress={scrollProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

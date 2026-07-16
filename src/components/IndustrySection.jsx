import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  {
    num: "01.",
    iconClass: "ph ph-leaf",
    title: "Agriculture",
    desc: "We support businesses sourcing bulk agricultural goods and commodities directly from global growers."
  },
  {
    num: "02.",
    iconClass: "ph ph-package",
    title: "Dry Fruits & Nuts",
    desc: "Securing dry fruits, almonds, walnuts, and cashew nuts from verified international suppliers."
  },
  {
    num: "03.",
    iconClass: "ph ph-cookie",
    title: "Spices & Food Ingredients",
    desc: "Procuring food ingredients, raw additives, FMCG goods, and exotic cooking spices."
  },
  {
    num: "04.",
    iconClass: "ph ph-shopping-bag",
    title: "Private Labels & Retail",
    desc: "Helping brands establish contract manufacturing and private label packaging globally."
  }
];

export default function IndustrySection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="section industry" id="industry">
      <div className="global-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <div className="small-text menu-label" style={{ color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '12px' }}>
              Industries We Serve
            </div>
            <h2 className="heading-2">
              Industries we support with sourcing solutions
            </h2>
          </div>
          <p className="regular-text" style={{ maxWidth: '400px', marginBottom: '12px' }}>
            Aurmont Partners works across diverse industries, adapting procurement strategies to meet unique operational, quality, and delivery requirements.
          </p>
        </div>

        <motion.div
          className="industry-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {industries.map((ind, index) => (
            <motion.div
              key={index}
              className="industry-card"
              variants={cardVariants}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <i className={`${ind.iconClass} industry-icon`} />
                <span className="industry-num">{ind.num}</span>
              </div>
              <h3 className="industry-title">{ind.title}</h3>
              <p className="industry-desc">{ind.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

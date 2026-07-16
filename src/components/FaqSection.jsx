import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What types of products does Aurmont Partners source?",
    answer: "We source bulk commodities, agricultural goods, dry fruits, spices, food ingredients, and consumer goods (FMCG) for private labeling."
  },
  {
    question: "How do you verify international suppliers?",
    answer: "Our team conducts supplier verification audits, evaluating facility capacities, quality certifications, compliance history, and credit records to minimize risk."
  },
  {
    question: "Is Aurmont Partners a freight forwarder or a marketplace?",
    answer: "No, we are a strategic procurement and trade partner. We assist with supplier selection, commercial negotiations, and trade advisory, rather than listing goods on a public marketplace."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq" id="faq">
      <div className="global-container">
        <div className="faq-grid">
          {/* Left Sidebar */}
          <div>
            <div className="small-text menu-label" style={{ color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '12px' }}>
              FAQs
            </div>
            <h2 className="heading-2" style={{ marginBottom: '24px' }}>
              Frequently asked questions
            </h2>
            <p className="regular-text" style={{ marginBottom: '32px' }}>
              Got other questions? Let us know.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <i className="ph ph-envelope" style={{ fontSize: '20px', color: 'var(--color-orange)' }} />
                <span className="regular-text" style={{ fontWeight: 500 }}>info@aurmontpartners.com</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <i className="ph ph-phone" style={{ fontSize: '20px', color: 'var(--color-orange)' }} />
                <span className="regular-text" style={{ fontWeight: 500 }}>+91 95996 46457</span>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="faq-item">
                  <div
                    className="faq-question-wrap"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ display: 'flex', alignItems: 'center' }}
                    >
                      <i className="ph ph-caret-down" style={{ fontSize: '18px', color: 'var(--color-cream)' }} />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="faq-answer">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

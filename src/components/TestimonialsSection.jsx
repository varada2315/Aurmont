import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    brand: "45 Degrees°",
    icon: "ph ph-arrow-up-right",
    quote: "Aurmont Partners has significantly improved our procurement reliability across global routes. Their supplier verification and negotiation process keeps our supply chain completely secure.",
    author: "Jan Fierri",
    role: "Global Procurement Director"
  },
  {
    brand: "ennLabs",
    icon: "ph ph-squares-four",
    quote: "Sourcing raw ingredients on schedule is critical for our retail projects. Aurmont consistently verifies high-quality suppliers and manages logistics without delays.",
    author: "Ayeesha Mulia",
    role: "FMCG Supply Chain Lead"
  },
  {
    brand: "Codecraft_",
    icon: "ph ph-code",
    quote: "Aurmont brought structure, transparency, and superior coordination to our commodity imports. Their transparent communication has saved us substantial operational costs.",
    author: "Jacob Onana",
    role: "General Manager, AgriFoods"
  },
  {
    brand: "Alpha Sourcing",
    icon: "ph ph-globe",
    quote: "Finding trusted suppliers globally was a huge challenge. Aurmont's end-to-end execution and market intelligence simplified our supply chains completely.",
    author: "Sarah Chen",
    role: "Sourcing Director"
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setItemsPerPage(3);
      } else if (window.innerWidth > 767) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial computation

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  return (
    <section className="section testimonials" id="testimonials">
      <div className="global-container">
        <div className="testimonials-wrap">
          {/* Testimonials Header with Side Navigation Buttons */}
          <div className="testimonial-header">
            <div className="main-header process">
              <div className="sub-title-pill-left">
                <div className="dot" />
                <div className="sub-text label">Testimonials</div>
              </div>
              <h2 className="heading-2 testimonial">
                Our partner satisfactions
              </h2>
            </div>

            {/* Slider Navigation Controls */}
            <div className="slider-wrap">
              <button
                className="testimonial-nav-btn"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="Previous testimonial"
              >
                <i className="ph ph-arrow-left" style={{ fontSize: '20px' }} />
              </button>
              <button
                className="testimonial-nav-btn"
                onClick={handleNext}
                disabled={currentIndex === maxIndex}
                aria-label="Next testimonial"
              >
                <i className="ph ph-arrow-right" style={{ fontSize: '20px' }} />
              </button>
            </div>
          </div>

          {/* Testimonial Cards Carousel Track */}
          <div className="testi-card-mask">
            <div
              className="testimonial-track"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% / ${itemsPerPage})))`
              }}
            >
              {testimonials.map((item, index) => (
                <div
                  key={index}
                  className="testimonial-card-wrapper"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <div className="testimonial-card">
                    {/* Brand Identifier */}
                    <div className="client-logo">
                      <i className={item.icon} />
                      <span>{item.brand}</span>
                    </div>

                    {/* Testimonial Message */}
                    <p className="testimonial-quote">
                      “{item.quote}”
                    </p>

                    {/* Client Profile */}
                    <div className="testimonial-author-block">
                      <div className="testimonial-author">
                        {item.author}
                      </div>
                      <div className="testimonial-role">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

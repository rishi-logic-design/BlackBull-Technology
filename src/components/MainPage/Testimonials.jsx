import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  animate,
} from "framer-motion";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import "./testimonials.scss";
import quoteIcon from "../../assets/img/Quote.svg";

const Testimonials = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragLimit, setDragLimit] = useState(0);

  const testimonials = [
    {
      text: "This was the third time we sought DIVICO's services, and from the start, they helped us shape our idea. The workshop sessions were key to defining who we are and how we want to be perceived, complemented by a coherent design. We would recommend their team to any startup.",
      company: "⎯ Pylo: Product Discovery, Brand Identity, UI/UX Design",
    },
    {
      text: "DIVICO identified critical points in the user experience and presented us with practical solutions. The improved navigation and interaction with our platform has positively impacted both our users and our KPIs.",
      company: "⎯ Workana: UX Audit",
    },
    {
      text: "We're working closely together to improve the efficiency of our news platform, enabling faster delivery of real-time content and increasing our responsiveness. The collaboration with DIVICO has been key to our platform.",
      company: "⎯ Latina: Team Extension",
    },
    {
      text: "It's been gratifying; they captured the tone and style we wanted to project in our campaign for new prospects in Mexico. They understood our needs and generated relevant content to position us and strengthen our online community.",
      company: "⎯ EasyPOS: Equipment Extension",
    },
    {
      text: "Its redesign made our platform more intuitive and visually appealing, significantly improving the user experience. Positive feedback was immediate, and internal optimizations for our clients allowed us to work more agilely and efficiently.",
      company: "⎯ Dinbeat: Product Redesign",
    },
    {
      text: "They provided quality service, ready to address any need we had as a company. The development of the app and dashboard was a clear and fluid process. Thanks to their work, we simplified internal processes and automated several tasks.",
      company: "⎯ SKU: UI/UX Design, Mobile App Development",
    },
  ];

  const visibleCards = 3;
  const cardWidth = 360 + 32; // card width + gap
  const totalGroups = testimonials.length - visibleCards;

  const x = useMotionValue(0);

  useEffect(() => {
    const calculateDragLimit = () => {
      const wrapperWidth = wrapperRef.current?.offsetWidth || 0;
      const trackWidth = trackRef.current?.scrollWidth || 0;
      const limit = wrapperWidth - trackWidth;
      setDragLimit(limit < 0 ? limit : 0);
    };

    calculateDragLimit();
    window.addEventListener("resize", calculateDragLimit);
    return () => window.removeEventListener("resize", calculateDragLimit);
  }, []);

  // Update current index on drag
  useEffect(() => {
    const unsubscribe = x.on("change", (latestX) => {
      const index = Math.round(-latestX / cardWidth);
      setCurrentIndex(Math.max(0, Math.min(index, totalGroups)));
    });
    return () => unsubscribe();
  }, [x, cardWidth, totalGroups]);

  const goToSlide = (index) => {
    const targetX = -index * cardWidth;
    animate(x, targetX, {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    });
    setCurrentIndex(index);
  };

  const handleMouseMove = (e) => {
    if (isHovered) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <section className="testimonial-section" ref={sectionRef}>
      <div className="testimonial-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          viewport={{ once: true }}
          className="testimonial-header"
        >
          <div className="testimonial-heading-row">
            <div className="testimonial-heading-left">
              <span className="testimonial-heading-label">Testimonials</span>
              <span className="testimonial-heading-line"></span>
              <span className="testimonial-heading-rating">5.0 ★</span>
            </div>
            <p className="testimonial-heading-right">
              Our clients and their words are the best testimony to the impact
              and commitment we leave in each project.
            </p>
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          className="carousel-container"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Custom Cursor */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="custom-cursor"
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.2 }}
                style={{ left: mousePosition.x, top: mousePosition.y }}
              >
                {mousePosition.x < window.innerWidth / 2 ? (
                  <FiArrowLeft />
                ) : (
                  <FiArrowRight />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Carousel Track */}
          <div className="carousel-wrapper" ref={wrapperRef}>
            <motion.div
              className="carousel-track"
              drag="x"
              dragConstraints={{ left: dragLimit, right: 0 }}
              dragElastic={0.08}
              style={{ x }}
              transition={{ type: "spring", bounce: 0.2 }}
              ref={trackRef}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="elementor-testimonial__content">
                  <div className="elementor-testimonial__image">
                    <img src={quoteIcon} alt="Quote" />
                  </div>
                  <div className="elementor-testimonial__text">
                    <p>{testimonial.text}</p>
                    <span>{testimonial.company}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="carousel-dots">
          {[...Array(totalGroups + 1)].map((_, index) => (
            <span
              key={index}
              className={`dot ${currentIndex === index ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

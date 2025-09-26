import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import "./aboutMain.scss";
import { logos } from "../../data/logosData";
import Footer from "../../layout/Footer";
import blurCircle from "../../assets/img/blurCircle.webp";
import img1 from "../../assets/img/aboutUs/img1.webp";
import img2 from "../../assets/img/aboutUs/img2.webp";
import img3 from "../../assets/img/aboutUs/img3.webp";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import PageTransition from "../../common/PageTransition";

// Register ScrollTrigger for GSAP
gsap.registerPlugin(ScrollTrigger);

const faqData = [
  {
    question: "Creative Collaboration",
    answer:
      "We foster spaces where creativity flows and ideas are transformed into innovative results that delight our clients and their audiences.",
  },
  {
    question: "Ethics and Social Commitment",
    answer:
      "We act with integrity, ensuring that every solution is not only functional and innovative, but also responsible and sustainable.",
  },
  {
    question: "Gratitude and Excellence",
    answer:
      "We believe in gratitude as a driver of excellence. We strive to deliver exceptional results that strengthen our relationship with each client.",
  },
];

const AboutMain = () => {
  const [openIndex, setOpenIndex] = useState(-1);
  const textRefs = useRef([]);

  useEffect(() => {
    textRefs.current.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0.2 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });
  }, []);

  // Refs for scroll-based image scale
  const img1Ref = useRef(null);
  const img2Ref = useRef(null);
  const img3Ref = useRef(null);

  const { scrollYProgress: scrollImg1 } = useScroll({
    target: img1Ref,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: scrollImg2 } = useScroll({
    target: img2Ref,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: scrollImg3 } = useScroll({
    target: img3Ref,
    offset: ["start end", "end start"],
  });

  const scaleImg1 = useTransform(scrollImg1, [0, 1], [1.1, 1]);
  const scaleImg2 = useTransform(scrollImg2, [0, 1], [1.1, 1]);
  const scaleImg3 = useTransform(scrollImg3, [0, 1], [1.1, 1]);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  // Blur circle image scroll effect
  const blurRef = useRef(null);
  const { scrollYProgress: blurProgress } = useScroll({
    target: blurRef,
    offset: ["start 90%", "end 10%"],
  });
  const blurOpacity = useTransform(blurProgress, [0, 1], [0, 1]);
  const blurScale = useTransform(blurProgress, [0, 0.5, 1], [0.8, 1, 1.2]);

  return (
    <PageTransition>
      <div className="about-container">
        <div className="about-title">
          <h1>Your strategic allies in every digital challenge</h1>
        </div>

        <div className="about-first-content">
          <div className="about-desc">
            Our mission is to think outside the box, discover what works, and
            create value for our clients, their audiences, and our team.
          </div>
          <div className="img">
            <motion.div
              ref={img1Ref}
              style={{ scale: scaleImg1 }}
              className="motion-wrapper"
            >
              <img src={img1} alt="About 1" />
            </motion.div>
          </div>
        </div>

        <hr />

        <div className="about-second-content">
          <div className="left">
            <p>Our History</p>
          </div>
          <div className="right">
            <h1>
              <span ref={(el) => (textRefs.current[0] = el)}>Since </span>
              <span ref={(el) => (textRefs.current[1] = el)}>
                our founding{" "}
              </span>
              <span ref={(el) => (textRefs.current[2] = el)}>in 2021 </span>
              <span ref={(el) => (textRefs.current[3] = el)}>in Lima, </span>
              <span ref={(el) => (textRefs.current[4] = el)}>
                Peru, DIVICO{" "}
              </span>
              <span ref={(el) => (textRefs.current[5] = el)}>
                (Digital Vista Consulting)
              </span>
              <span ref={(el) => (textRefs.current[6] = el)}> has </span>
              established
              <span ref={(el) => (textRefs.current[7] = el)}> itself </span>
              as an international team of experts. Each member brings a unique
              perspective to solving complex challenges, turning ideas into
              success stories. More than digital solutions, we create lasting
              relationships that generate meaningful results and positively
              impact the lives of thousands.
            </h1>
          </div>
        </div>

        <hr />

        <div className="belief">
          <p className="title">Our Belief</p>
          <h4 className="desc1">
            Our faith in God is the inspiration that drives us to seek
            innovation in everything we do. We believe in listening,
            collaborating, and researching to discover what truly matters:
            delivering results that generate value and make a difference.
          </h4>
        </div>

        <div className="belief-img">
          <motion.div
            ref={img2Ref}
            style={{ scale: scaleImg2 }}
            className="img1 motion-wrapper"
          >
            <img src={img2} alt="About 2" />
          </motion.div>

          <motion.div
            ref={img3Ref}
            style={{ scale: scaleImg3 }}
            className="img2 motion-wrapper"
          >
            <img src={img3} alt="About 3" />
          </motion.div>
        </div>

        <hr />
        
        <div className="choose-us">
          <p>Why choose us?</p>
        </div>

        <div className="choose-us-text1">
          <h2 className="title1">1) Collaboration as a pillar</h2>
          <p className="desc1">
            Open communication and transparency are the foundation of everything
            we do. We work closely with our clients, ensuring that every
            decision is aligned with their objectives and that every project
            exceeds expectations.
          </p>
        </div>

        <div className="blur-circle" ref={blurRef}>
          <motion.img
            style={{ opacity: blurOpacity, scale: blurScale }}
            src={blurCircle}
            alt="Blur Circle"
          />
        </div>

        <div className="choose-us-text2">
          <h2 className="title2">2) Forward-looking innovation</h2>
          <p className="desc2">
            We don't just solve today's challenges, we also develop solutions
            ready for tomorrow. Our projects are robust, scalable, and designed
            to be relevant over the long term.
          </p>
        </div>

        <div className="our-value">
          <div className="our-left">
            <p className="our-title">Our Values</p>
            <h4 className="our-desc">Principles that guide each step</h4>
          </div>

          <div className="faq-right-about">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div className="faq-item-about" key={index}>
                  <button
                    className="faq-question-about"
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{item.question}</span>
                    <motion.div
                      className="custom-icon-about"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.span className="horizontal-about" />
                      <motion.span
                        className="vertical-about"
                        animate={{ scaleY: isOpen ? 0 : 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="faq-answer-about"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="faq-divider-about" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="logos-about">
          <p className="logos-title">Friendships made along the way</p>
          <div className="logos-reveal-about">
            {logos.map((logo, idx) => (
              <img key={idx} src={logo.src} alt={logo.alt} />
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default AboutMain;

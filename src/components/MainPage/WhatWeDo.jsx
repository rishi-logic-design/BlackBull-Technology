import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./whatWeDo.scss";
import MagneticButton from "../../common/MagneticButton";
// import MagneticButton from "../../common/MagneticButton"; // Uncomment if used

gsap.registerPlugin(ScrollTrigger);

const WhatWeDo = () => {
  const textRefs = useRef([]);

  useEffect(() => {
    textRefs.current.forEach((el) => {
      if (!el) return;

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

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const lines = [
    "We are passionate about bringing",
    "our clients' ideas to life",
    ", taking them from initial concept to",
    "commercial success. Our team",
    "of strategists, designers, and engineers work",
    "together to deliver unique solutions",
    "that create impact in the digital world.",
  ];

  return (
    <div className="whatwedo" data-logo-theme="light">
      <div className="left">
        <h4>What we do</h4>
      </div>
      <div className="right">
        <p>
          {lines.map((line, index) => (
            <span
              key={index}
              className="reveal-text"
              ref={(el) => (textRefs.current[index] = el)}
            >
              {line}
            </span>
          ))}
        </p>

        {/* Optional Button Section */}
        <MagneticButton>
          <button>
            <a href="/about">About Us ↗</a>
          </button>
        </MagneticButton>
      </div>
    </div>
  );
};

export default WhatWeDo;

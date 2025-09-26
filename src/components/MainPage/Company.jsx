import React, { useEffect, useRef } from "react";
import { logos } from "../../data/logosData";
import "./company.scss";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import design from "../../assets/img/grettyImage.webp";
import blur from "../../assets/img/blurCircle.webp";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Launched Projects", value: 40, suffix: "+" },
  { label: "Customer References", value: 52, suffix: "%" },
  { label: "Satisfied Users", value: 1000, suffix: "+" },
];

const Company = () => {
  const containerRef = useRef(null);
  const blurRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !blurRef.current) return;

    gsap.fromTo(
      blurRef.current,
      { scale: 1 },
      {
        scale: 1.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <section className="company-section" ref={containerRef}>
      <div className="background-container">
        <img src={design} alt="bg" className="bg-design" />
        <img ref={blurRef} src={blur} alt="blur" className="blur-circle" />

        <div className="content">
          <p className="para">
            We build relationships based on trust and collaboration. Every
            project is an opportunity to make a significant impact in the
            digital world and guide our clients toward success.
          </p>

          <div className="stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-box">
                <h2>
                  {stat.value}
                  {stat.suffix || "+"}
                </h2>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <hr />

          <div className="logos">
            {logos.map((logo, idx) => (
              <img key={idx} src={logo.src} alt={logo.alt} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Company;

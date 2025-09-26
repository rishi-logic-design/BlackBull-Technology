import React, { useEffect, useRef } from "react";
import "./process.scss";
import img1 from "../../assets/img/img1.jpg";
import img2 from "../../assets/img/img2.jpg";
import img3 from "../../assets/img/img3.jpg";
import img4 from "../../assets/img/img4.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    img: img1,
    title: "Discovery and Strategy",
    desc: "We begin by delving into your vision, thoroughly understanding your goals, and mapping out a clear path to achieving them. We plan precisely to define tangible goals and ensure that each step brings us closer to them.",
  },
  {
    img: img2,
    title: "Agile Sprints",
    desc: "We work in short cycles, with each sprint delivering concrete results. We maintain constant communication so you're aware of progress and can adjust as you go.",
  },
  {
    img: img3,
    title: "Review and Optimization",
    desc: "After each sprint, we review progress and fine-tune details. Feedback is key to ensuring we're on track and that the value delivered meets your expectations.",
  },
  {
    img: img4,
    title: "Delivery and Continuous Growth",
    desc: "We deliver solutions that not only meet but exceed your expectations. Once the project is complete, we continue to optimize and explore ways to further innovate your digital presence.",
  },
];

const Process = () => {
  const sectionRefs = useRef([]);
  const imageRefs = useRef([]);
  const textRefs = useRef([]);

  useEffect(() => {
    sectionRefs.current.forEach((_, i) => {
      // 👇 Reveal Text Animation
      gsap.fromTo(
        textRefs.current[i],
        { z: 100, opacity: 0 },
        {
          z: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRefs.current[i],
            start: "top 80%",
            end: "bottom 30%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // 👇 Parallax Image Animation
      gsap.to(imageRefs.current[i], {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRefs.current[i],
          start: "top bottom", 
          end: "bottom top",   // leave screen
            toggleActions: "play reverse play reverse",

          scrub: true,         // smooth parallax
        },
      });
    });
  }, []);

  return (
    <div className="process">
      <div className="process-title">
        <h1 className="process-title">Our Process</h1>
      </div>

      <div className="process-content">
        <h1 className="process-heading">Project life cycle</h1>

        {steps.map((step, index) => (
          <div
            className="step-wrapper"
            key={index}
            ref={(el) => (sectionRefs.current[index] = el)}
          >
            <div className="img-wrap" ref={(el) => (imageRefs.current[index] = el)}>
              <img src={step.img} alt={`Step ${index + 1}`} />
            </div>
            <div className="text-wrap" ref={(el) => (textRefs.current[index] = el)}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Process;

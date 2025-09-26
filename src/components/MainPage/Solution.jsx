import React, { useRef } from "react";
import "./solution.scss";
import { FaChessKnight, FaPencilRuler, FaCode, FaCubes } from "react-icons/fa";
import gsap from "gsap";
import arrow from "../../assets/img/arrow-link.svg";

const data = [
  {
    icon: <FaChessKnight />,
    title: "Strategy and Consulting",
    desc: "Every project starts with a solid foundation. With ➤ Product Discovery, we define the optimal structure; conduct ➤ UX Audits to perfect user experience; create ➤ UI concepts; and prepare ➤ Investor Pitch decks.",
  },
  {
    icon: <FaPencilRuler />,
    title: "Design and User Experience",
    desc: "We create UI/UX designs that combine aesthetics and functionality. From websites and mobile apps to logo designs and brand identities for impactful communication.",
  },
  {
    icon: <FaCode />,
    title: "Development",
    desc: "We develop scalable web and mobile applications using the latest technologies, ensuring performance and quality.",
  },
  {
    icon: <FaCubes />,
    title: "Specialized Solutions",
    desc: "We offer customized digital solutions tailored to specific industries and business needs.",
  },
];

const Solution = () => {
  const arrowRefs = useRef([]);

  const handleMouseEnter = (index) => {
    const el = arrowRefs.current[index];
    if (!el) return;
    gsap.fromTo(el, { x: 20, y: -20, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.3 });
  };

  const handleMouseLeave = (index) => {
    const el = arrowRefs.current[index];
    if (!el) return;
    gsap.to(el, { x: 20, y: -20, opacity: 0, duration: 0.3 });
  };

  return (
    <div className="solution">
      <div className="left">
        <h4>Our Solutions</h4>
      </div>
      <div className="right">
        {data.map((item, index) => (
          <div
            className="card"
            key={index}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <div className="arrow-wrapper">
              <img
                src={arrow}
                alt="arrow"
                className="arrow"
                ref={(el) => (arrowRefs.current[index] = el)}
              />
            </div>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Solution;

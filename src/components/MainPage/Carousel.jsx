import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import "./carousel.scss";
import { projectsData } from "../../data/projectsData";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import gsap from "gsap";
import logo from "../../assets/img/arrow-link.svg"; // Adjust the path as needed

const SLIDE_WIDTH = 828;
const CLONE_COUNT = 2;

const Carousel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(false);
  const [cursorDir, setCursorDir] = useState("right");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [scrolling, setScrolling] = useState(false);

  const loopData = [
    ...projectsData.slice(0,CLONE_COUNT),
    ...projectsData,
    ...projectsData.slice(0, CLONE_COUNT),
  ];

  const scrollToIndex = (index) => {
    const slider = sliderRef.current;
    if (!slider) return;

    setScrolling(true);
    slider.scrollTo({
      left: SLIDE_WIDTH * (index + CLONE_COUNT),
      behavior: "smooth",
    });

    setTimeout(() => setScrolling(false), 600);
  };

  const handleScroll = () => {
    if (scrolling) return;
    const slider = sliderRef.current;
    const index = Math.round(slider.scrollLeft / SLIDE_WIDTH);
    const adjustedIndex =
      (index - CLONE_COUNT + projectsData.length) % projectsData.length;

    setActiveIndex(adjustedIndex);

    if (index < CLONE_COUNT) {
      slider.scrollLeft = SLIDE_WIDTH * (projectsData.length + CLONE_COUNT);
    } else if (index >= projectsData.length + CLONE_COUNT) {
      slider.scrollLeft = SLIDE_WIDTH * CLONE_COUNT;
    }
  };

  // 🖱️ Custom cursor
  const handleMouseMove = (e) => {
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCursorPos({ x, y });
    const tag = e.target.tagName;
    setShowCursor(!["H1", "P", "SPAN", "BUTTON", "A",].includes(tag));
    setCursorDir(x < rect.width / 2 ? "left" : "right");
  };

  // ▶️ Next & Prev slide logic
  const goNext = () => scrollToIndex((activeIndex + 1) % projectsData.length);
  const goPrev = () =>
    scrollToIndex(
      (activeIndex - 1 + projectsData.length) % projectsData.length
    );

  useEffect(() => {
    const slider = sliderRef.current;
    slider.scrollLeft = SLIDE_WIDTH * CLONE_COUNT;

    slider.addEventListener("scroll", handleScroll);
    return () => slider.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="container-carousel" ref={containerRef}>
      <h1 className="carousel-title">We did It</h1>

      <div
        className="carousel-slider"
        ref={sliderRef}
        onMouseEnter={() => setShowCursor(true)}
        onMouseLeave={() => setShowCursor(false)}
        onMouseMove={handleMouseMove}
      >
        {loopData.map((item, index) => {
          const boxRef = useRef(null);
          const { scrollYProgress } = useScroll({
            target: boxRef,
            offset: ["start end", "end start"],
          });
          const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

          return (
            <div
              className="box-1"
              key={index}
              ref={boxRef}
              onClick={() => navigate(`/project/${item.id}`)}
              style={{ cursor: "pointer" }}
            >
              <div className="tag-overlay">
                <p>{item.tag}</p>
                <a className="logo" href="#">
                  <img src={logo} alt="Logo" />
                </a>
              </div>
              <motion.img
                src={item.img}
                alt={item.title}
                style={{ scale }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              <motion.div
                style={{ scale }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="img-shadow"
              />
              <div className="bottom">
                <div className="bottom-content">
                  <h1>{item.title}</h1>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          );
        })}

        <AnimatePresence>
          {showCursor && (
            <motion.div
              className="custom-cursor"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                x: cursorPos.x - 25,
                y: cursorPos.y - 25,
                opacity: 1,
                scale: 1,
              }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={cursorDir === "right" ? goNext : goPrev}
            >
              {cursorDir === "right" ? <FiArrowRight /> : <FiArrowLeft />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="carousel-dots">
        {projectsData.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === activeIndex ? "active" : ""}`}
            onClick={() => scrollToIndex(index)}
          />
        ))}
      </div>

      <div className="section-heading">
        <span className="line" />
        <h2>Our Projects</h2>
      </div>
    </div>
  );
};

export default Carousel;

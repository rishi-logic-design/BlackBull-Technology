import React, { useEffect, useRef, useCallback } from "react";
import "./heroSection.scss";
import hero from "../../assets/img/hero1.webp";
import gsap from "gsap";
import { MdOutlineChatBubble } from "react-icons/md";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

const lines = [
  "Thousands Of Companies Trusted Us",
  "We Are A Team Of Experts",
  "We Are Here To Help You",
];

const HeroSection = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const iconWrapperRef = useRef(null);
  const iconRef = useRef(null);
  const bounceAnim = useRef(null);
  const imageRef = useRef(null);

  // Framer motion scroll-based image scaling
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 0.8]);

  // 🔁 Typing animation
  const showLine = useCallback((index) => {
    const line = lines[index];
    const chars = [];

    containerRef.current.innerHTML = "";

    line.split("").forEach((char) => {
      const span = document.createElement("span");
      span.innerText = char;
      span.style.display = "inline-block";
      span.style.transform = "rotateY(180deg)";
      span.style.opacity = 0;
      chars.push(span);
      containerRef.current.appendChild(span);
    });

    gsap.to(chars, {
      rotateY: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.05,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(chars.reverse(), {
          rotateY: 180,
          opacity: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.in",
          delay: 1,
          onComplete: () => {
            showLine((index + 1) % lines.length);
          },
        });
      },
    });
  }, []);

  useEffect(() => {
    showLine(0);
  }, [showLine]);

  // 🎯 Hover bounce effect on icon
  useEffect(() => {
    const wrapper = iconWrapperRef.current;
    const icon = iconRef.current;

    const handleEnter = () => {
      gsap.to(wrapper, {
        filter: "brightness(0.8)",
        duration: 0.3,
      });

      bounceAnim.current = gsap.to(icon, {
        scale: 1.15,
        yoyo: true,
        repeat: -1,
        duration: 0.6,
        ease: "power1.inOut",
      });
    };

    const handleLeave = () => {
      gsap.to(wrapper, {
        filter: "brightness(1)",
        duration: 0.3,
      });

      if (bounceAnim.current) {
        bounceAnim.current.kill();
        gsap.to(icon, {
          scale: 1,
          duration: 0.3,
        });
      }
    };

    wrapper.addEventListener("mouseenter", handleEnter);
    wrapper.addEventListener("mouseleave", handleLeave);

    return () => {
      wrapper.removeEventListener("mouseenter", handleEnter);
      wrapper.removeEventListener("mouseleave", handleLeave);
      bounceAnim.current?.kill();
    };
  }, []);

  return (
    <div className="Hero-main" data-logo-theme="dark">
      <div className="scroll-img">
        <motion.img
          ref={imageRef}
          className="hero-img"
          src={hero}
          alt="hero"
          style={{ scale }}
        />
      </div>

      <div className="hero-content">
        <h1 className="hero-title">We innovate your Digital Presence</h1>
        <div className="hero-subtitle" ref={containerRef} />

        <div className="project">
          <div
            className="icon-wrapper"
            ref={iconWrapperRef}
            onClick={() => navigate("/contact")}
          >
            <div className="icon-inner">
              <MdOutlineChatBubble className="icon" ref={iconRef} />
            </div>
          </div>
          <p>Let's start your project</p>
        </div>

        <p className="text">
          We transform ideas into results. As a digital consultancy, we empower
          startups and companies to create a lasting impact on their audiences.
        </p>
      </div>

      <div className="carousel">
        <h1>We did it</h1>
      </div>

      <div className="overlay" />
    </div>
  );
};

export default HeroSection;

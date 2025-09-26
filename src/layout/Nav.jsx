// layout/Nav.jsx
import React, { useState, useEffect, useRef } from "react";
import Button from "../components/navbar/Button";
import "./nav.scss";
import { AnimatePresence, motion } from "framer-motion";
import Links from "../components/navbar/Links";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/img/logo1.webp";

const menuVariants = {
  open: {
    width: "430px",
    height: "495px",
    top: "-25px",
    right: "-25px",
    transition: { duration: 0.75, type: "tween", ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    width: "100px",
    height: "40px",
    top: "0px",
    right: "100px",
    transition: {
      duration: 0.75,
      delay: 0.35,
      type: "tween",
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

// Logo animation variants
const logoVariants = {
  light: {
    filter: "brightness(0) saturate(100%) invert(0%)", // Black color for light backgrounds
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  dark: {
    filter: "brightness(0) saturate(100%) invert(100%)", // White color for dark backgrounds
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
};

// Function to get luminance of a color
const getLuminance = (r, g, b) => {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

// Function to check if background is light or dark
const getBackgroundLuminance = (element) => {
  const style = window.getComputedStyle(element);
  const bgColor = style.backgroundColor;

  if (bgColor === "rgba(0, 0, 0, 0)" || bgColor === "transparent") {
    // If transparent, check parent element
    if (element.parentElement && element.parentElement !== document.body) {
      return getBackgroundLuminance(element.parentElement);
    }
    return 1; // Default to light if no background found
  }

  const rgb = bgColor.match(/\d+/g);
  if (rgb && rgb.length >= 3) {
    const [r, g, b] = rgb.map(Number);
    return getLuminance(r, g, b);
  }

  return 1; // Default to light
};

const Nav = () => {
  const [isActive, setIsActive] = useState(false);
  const [logoTheme, setLogoTheme] = useState("dark");
  const logoRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setIsActive(false); // Close menu on route change
  }, [location]);

  // Automatic background detection
  useEffect(() => {
    const detectBackground = () => {
      if (!logoRef.current) return;

      const logoRect = logoRef.current.getBoundingClientRect();
      const centerX = logoRect.left + logoRect.width / 2;
      const centerY = logoRect.top + logoRect.height / 2;

      // Get element behind logo
      const elementBelow = document.elementFromPoint(centerX, centerY + 100); // Look slightly below logo

      if (elementBelow) {
        const luminance = getBackgroundLuminance(elementBelow);
        // If luminance > 0.5, it's a light background, so use dark logo
        setLogoTheme(luminance > 0.5 ? "light" : "dark");
      }
    };

    // Initial detection
    detectBackground();

    // Detect on scroll
    const handleScroll = () => {
      detectBackground();
    };

    // Detect on resize
    const handleResize = () => {
      detectBackground();
    };

    // Use intersection observer for better performance
    const observer = new IntersectionObserver(
      (entries) => {
        detectBackground();
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "0px 0px -50px 0px",
      }
    );

    // Observe body changes
    if (document.body) {
      observer.observe(document.body);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Also detect when content changes (for SPAs)
    const mutationObserver = new MutationObserver(() => {
      setTimeout(detectBackground, 100);
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = window.innerWidth <= 768;

  const responsiveMenuVariants = {
    open: {
      width: isMobile ? "350px" : 420,
      height: isMobile ? "390px" : 390,
      top: isMobile ? "20px" : "-25px",
      right: isMobile ? "10px" : "-25px",
      left: "auto",
      transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
    },
    closed: {
      width: 100,
      height: 40,
      top: "0px",
      right: isMobile ? "10px" : "auto",
      left: "auto",
      transition: { duration: 0.75, delay: 0.35, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <div className="header">
      <div className="logo-wrapper" ref={logoRef}>
        <a href="/" className="logo-link">
          <motion.img
            src={logo}
            alt="Logo"
            variants={logoVariants}
            animate={logoTheme}
            initial="dark"
          />
        </a>
      </div>

      <motion.div
        variants={responsiveMenuVariants}
        animate={isActive ? "open" : "closed"}
        initial="closed"
        className="menu"
      >
        <AnimatePresence>{isActive && <Links />}</AnimatePresence>
      </motion.div>
      <Button isActive={isActive} setIsActive={setIsActive} />
    </div>
  );
};

export default Nav;

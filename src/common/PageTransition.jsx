// PageTransition.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";

// Slide overlay animation
const slideVariants = {
  initial: { y: "100vh" },
  animate: { y: "100vh" },
  exit: {
    y: 0,
    transition: {
      duration: 1,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

// Page zoom and move up (perspective)
const perspectiveVariants = {
  initial: { scale: 1, y: 0 },
  animate: { scale: 1, y: 0 },
  exit: {
    scale: 0.9,
    y: -150,
    opacity: 0.5,
    transition: {
      duration: 1.2,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

// Content fade and lift on load
const contentVariants = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 5, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    opacity: 0,
    y: -40,
    transition: { duration: 5, ease: [0.76, 0, 0.24, 1] },
  },
};

const PageTransition = ({ children }) => {
  useEffect(() => {
    const scrollTimeout = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 700);
    return () => clearTimeout(scrollTimeout);
  }, []);

  return (
    <div className="page-transition-wrapper" style={{ position: "relative", overflow: "hidden" }}>
      {/* Slide Transition Overlay */}
      <motion.div
        className="slide"
        variants={slideVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          backgroundColor: "white",
          zIndex: 10,
        }}
      />

      {/* Page Perspective Zoom */}
      <motion.div
        variants={perspectiveVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ zIndex: 5 }}
      >
        {/* Page Content */}
        <motion.div
          variants={contentVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PageTransition;

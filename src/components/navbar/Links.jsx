import React, { useState } from "react";
import "./links.scss";
import { links } from "../../data/linksData";
import { footerLinks } from "../../data/linksData";
import { motion } from "framer-motion";

const perspective = {
  
  initial: {
    opacity: 0,
    rotateX: 90,
    // translateY: 10,
    // translateX: -20,
  },
  enter: (i) => ({
    opacity: 1,
    rotateX: 0,
    // translateY: 0,
    // translateX: 0,
    transition: {
      duration: 0.65,
      opacity: { duration: 0.35 },
      delay: 0.5 + i * 0.1,
    },
    ease: [0.215, 0.61, 0.355, 1],
  }),
  exit: {
    opacity: 0,
  },
};

const slideIn = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.5 + i * 0.1,
    },
    ease: [0.215, 0.61, 0.355, 1],
  }),
  exit: {
    opacity: 0,
  },
};


const Links = () => {
  return (
    <div className="nav">
      <div className="body">
        {links.map((link, i) => (
          <div
            key={i}
            className="linkContainer"
          >
            <motion.div
              custom={i}
              variants={perspective}
              animate="enter"
              exit="exit"
              initial="initial"
             
            >
              <a href={link.href}>{link.title}</a>
            </motion.div>
          </div>
        ))}
      </div>
        <hr />
      <motion.div className="footer">
        {footerLinks.map((link, i) => {
          const { title, href } = link;
          return (
            <motion.a
              variants={slideIn}
              custom={i}
              initial="initial"
              animate="enter"
              exit="exit"
              key={`f_${i}`}
            >
             <a href={link.href}>{link.title}</a> 
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Links;

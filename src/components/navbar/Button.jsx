import React, { useState } from "react";
import "./bottom.scss";
import { motion } from "framer-motion";

const Button = ({ isActive, setIsActive }) => {
  return (
    <div
      onClick={() => {
        setIsActive(!isActive);
      }}
      className="button"
    >
      <motion.div className="slider" animate={{top: isActive ? "-100%" : "0"}}
      transition={{duration: 0.5, ease: [0.76, 0 , 0.24, 1]}}
      >
        <div className="el">
            <PerspectiveText label="Menu"/>
        </div>
        <div className="el">
            <PerspectiveText label="Close"/>
        </div>
      </motion.div>
    </div>
  );
};

function PerspectiveText({ label }) {
  return (
    <div className="perspectiveText">
      <p>{label}</p>
      <p>{label}</p>
    </div>
  );
}


export default Button;

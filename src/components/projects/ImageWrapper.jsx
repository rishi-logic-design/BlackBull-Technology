// ImageWrapper.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ImageWrapper = ({ src, alt }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <motion.div className="image-wrapper" ref={ref}>
      <motion.img
        src={src}
        alt={alt}
        style={{ scale }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </motion.div>
  );
};

export default ImageWrapper;
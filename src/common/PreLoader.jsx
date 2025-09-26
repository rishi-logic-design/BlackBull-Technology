// React Component
import React, { useEffect, useRef } from "react";
import "./preloader.scss";
import gsap from "gsap";
import { initialPath, finalPath } from "./../hooks/curvePath";
import loadingImg from "../assets/img/cropped-fabicon.png.webp";

const Preloader = ({ onFinish }) => {
  const pathRef = useRef();
  const preloaderRef = useRef();
  const imgMaskRef = useRef();

  useEffect(() => {
    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          y: "-100%",
          duration: 1,
          ease: "power2.inOut",
          onComplete: () => {
            if (onFinish) onFinish();
          },
        });
      },  
    });

    // SVG path morph animation
    timeline.to(pathRef.current, {
      attr: { d: finalPath },
      duration: 1.2,
      ease: "power2.inOut",
      delay: 0.5,
    });

    // Water fill effect
    gsap.fromTo(
      imgMaskRef.current,
      { height: "0%" },
      {
        height: "100%",
        duration: 1.5,
        ease: "power2.inOut",
        delay: 0.8, 
      }
    );
    
  }, [onFinish]);
  

  return (
    <div className="preloader-wrapper" ref={preloaderRef}>
      <svg className="preloader-svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path ref={pathRef} d={initialPath} fill="#111" />
      </svg>
      <div className="preloader-img">
        <img className="img-base" src={loadingImg} alt="" />
        <div className="fill-mask" ref={imgMaskRef}>
          <img className="img-fill" src={loadingImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
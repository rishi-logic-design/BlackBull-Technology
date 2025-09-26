import React, { useRef, useEffect } from 'react';
import './maskedReveal.scss';
import gsap from 'gsap';

const MaskedReveal = ({ children }) => {
  const cursorRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const wrapper = wrapperRef.current;

    const moveCursor = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      gsap.to(cursor, {
        x: x - 50,
        y: y - 50,
        duration: 0.3,
        ease: "power3.out"
      });
    };

    wrapper.addEventListener('mousemove', moveCursor);

    return () => {
      wrapper.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <div className="masked-reveal-wrapper" ref={wrapperRef}>
      <div className="masked-reveal-cursor" ref={cursorRef}></div>
      <div className="masked-reveal-text">{children}</div>
    </div>
  );
};

export default MaskedReveal;

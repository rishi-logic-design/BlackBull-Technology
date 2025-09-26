// src/components/AboutUs.jsx
import React, { useEffect } from 'react'
import "./aboutUs.scss"
import AboutMain from '../components/aboutUs/AboutMain'

const AboutUs = () => {
   useEffect(() => {
    window.scrollTo(0, 0); // 👈 force scroll to top on page load
  }, []);
  return (
    <section className="about-us" data-logo-theme="dark" id="about">
      <AboutMain/>
    </section>
  )
}

export default AboutUs

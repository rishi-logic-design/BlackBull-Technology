import React, { useEffect } from "react";
import "./home.scss";
import HeroSection from "../components/MainPage/HeroSection";
import WhatWeDo from "../components/MainPage/WhatWeDo";
import Solution from "../components/MainPage/Solution";
import Process from "../components/MainPage/Process";
import Company from "../components/MainPage/Company";
import Testimonials from "../components/MainPage/Testimonials";
import ToDoList from "../components/MainPage/ToDoList";
import Footer from "../layout/Footer";
import Carousel from "../components/MainPage/Carousel";
import SmoothScroll from "../common/LocoScroll";
import PageTransition from "../common/PageTransition";

const Home = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.style.scrollBehavior = "smooth";
    return () => {
      document.body.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <main className="main" style={{ overflow: "visible" }}>
        <HeroSection />
        <Carousel />
        <WhatWeDo />
        <Solution />
        <Process />
        <Company />
        <Testimonials />
        <ToDoList />
        <Footer />
    </main>
  );
};

export default Home;

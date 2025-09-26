// App.jsx or AppContent.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Projects from "./pages/Projects";
import ProjectDetail from "./components/projects/ProjectDetail";
import Contact from "./pages/Contact";
import PrivacyAndPolicies from "./components/footer/PrivacyAndPolicies";
import ScrollToTop from "./common/ScrollToTop";
import SmoothScroll from "./common/LocoScroll";
import Preloader from "./common/PreLoader";

const AppContent = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  return (
    <>
      <div>
        <SmoothScroll />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyAndPolicies />} />
          </Route>
        </Routes>
      </div>
      
      {showPreloader && <Preloader onFinish={handlePreloaderComplete} />}
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
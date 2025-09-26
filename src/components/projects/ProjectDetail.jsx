import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projectsData } from "../../data/projectsData";
import "./projectDetail.scss";
import Footer from "../../layout/Footer";
import PageTransition from "../../common/PageTransition";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Preloader from "../../common/PreLoader";

gsap.registerPlugin(ScrollToPlugin);

const ProjectDetail = () => {
  const textRefs = useRef([]);
  const containerRef = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPreloader, setShowPreloader] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);
  const project = projectsData.find((p) => p.id === id);

  // Simplified scroll reset function
  const scrollToTop = () => {
    // Stop Lenis if exists
    if (window.lenis) {
      window.lenis.stop();
    }

    // Reset scroll position
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Set manual scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  };

  // Handle preloader completion
  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    scrollToTop();
    
    // Restart Lenis after preloader
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.start();
      }
    }, 100);
  };

  // Initial setup on component mount
  useLayoutEffect(() => {
    scrollToTop();
    setShowPreloader(true);
    setIsNavigating(false);
  }, [id]);

  // Main component effects
  useEffect(() => {
    if (!showPreloader) {
      // Animate container after preloader
      if (containerRef.current) {
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            delay: 0.1,
          }
        );
      }

      // Setup text animations
      textRefs.current.forEach((el) => {
        if (el) {
          gsap.fromTo(
            el,
            { opacity: 0.2 },
            {
              opacity: 1,
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                end: "bottom 60%",
                scrub: true,
                toggleActions: "play reverse play reverse",
              },
            }
          );
        }
      });

      // Refresh ScrollTrigger
      if (gsap.ScrollTrigger) {
        gsap.ScrollTrigger.refresh();
      }
    }
  }, [showPreloader, id]);

  if (!project) return <div className="not-found">Project Not Found</div>;

  const currentIndex = projectsData.findIndex((p) => p.id === id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  // Enhanced next project navigation with preloader
  const handlePreviewClick = (nextId) => {
    if (isNavigating) return; // Prevent multiple clicks
    
    setIsNavigating(true);
    
    // Stop scrolling and reset
    scrollToTop();
    
    // Show preloader immediately
    setShowPreloader(true);

    // Animate out current content
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          // Navigate to next project
          navigate(`/project/${nextId}`);
        },
      });
    } else {
      // Direct navigation if no container
      navigate(`/project/${nextId}`);
    }
  };

  // Back button handler
  const handleBackClick = (e) => {
    e.preventDefault();
    
    if (isNavigating) return;
    setIsNavigating(true);
    
    scrollToTop();

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          navigate("/projects");
        },
      });
    } else {
      navigate("/projects");
    }
  };

  // Scroll animations for images
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  const img2Ref = useRef(null);
  const { scrollYProgress: scrollYProgress2 } = useScroll({
    target: img2Ref,
    offset: ["start end", "end start"],
  });
  const scale2 = useTransform(scrollYProgress2, [0, 1], [1.2, 1]);

  return (
    <PageTransition>
      {/* Preloader */}
      {showPreloader && (
        <Preloader onFinish={handlePreloaderComplete} />
      )}

      {/* Main Content - Only show when preloader is complete */}
      {!showPreloader && (
        <motion.div
          className="project-detail"
          data-logo-theme="dark"
          ref={containerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Link className="back-button" to="/projects" onClick={handleBackClick}>
            ← Back
          </Link>

          <div className="first-content">
            <motion.h1
              className="title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {project.title}
            </motion.h1>

            <motion.div
              className="desc1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {project.description}
            </motion.div>

            <motion.div
              className="img"
              ref={imgRef}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.img
                src={project.img}
                alt={project.title}
                style={{ scale }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>

            <motion.p
              className="desc2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {(() => {
                const text = project.desc;
                const parts = [];
                let lastIndex = 0;

                project.highlights.forEach((highlight, index) => {
                  const pos = text.indexOf(highlight, lastIndex);
                  if (pos !== -1) {
                    parts.push(text.substring(lastIndex, pos));
                    parts.push(
                      <span
                        key={index}
                        ref={(el) => (textRefs.current[index] = el)}
                      >
                        {highlight}
                      </span>
                    );
                    lastIndex = pos + highlight.length;
                  }
                });

                parts.push(text.substring(lastIndex));
                return parts;
              })()}
            </motion.p>

            <motion.div
              className="project-meta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="meta-item">
                <h4>Services</h4>
                <p>{project.services.join(", ")}</p>
              </div>
              <div className="meta-item">
                <h4>Customer</h4>
                <p>{project.title}</p>
              </div>
              <div className="meta-item">
                <h4>Year</h4>
                <p>{project.year}</p>
              </div>
              <div className="meta-item">
                <h4>Website</h4>
                <p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.website} ↗
                  </a>
                </p>
              </div>
            </motion.div>

            <motion.div
              className="img2"
              ref={img2Ref}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.img
                src={project.images[0]}
                alt={`${project.title} Secondary`}
                style={{ scale: scale2 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>

            <motion.div
              className="detail1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="left">
                <p>{project.sections.client.heading}</p>
              </div>
              <div className="right">
                <h1
                  className="section-title"
                  ref={(el) => (textRefs.current[3] = el)}
                >
                  {project.sections.client.title}
                </h1>
                {project.sections.client.paragraphs.map((para, i) => (
                  <p key={i} ref={(el) => (textRefs.current[4 + i] = el)}>
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="detail2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <div className="left">
                <p>{project.sections.challenge.heading}</p>
              </div>
              <div className="right">
                <h1
                  className="section-title"
                  ref={(el) => (textRefs.current[5] = el)}
                >
                  {project.sections.challenge.title}
                </h1>
                {project.sections.challenge.paragraphs.map((para, i) => (
                  <p key={i} ref={(el) => (textRefs.current[6 + i] = el)}>
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            className="img3"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <img src={project.images[1]} alt="" />
          </motion.div>

          <motion.div
            className="detail3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <div className="left">
              <p>{project.sections.process.heading}</p>
            </div>
            <div className="right">
              {project.sections.process.steps.map((step, i) => (
                <div key={i}>
                  <h2 ref={(el) => (textRefs.current[7 + i * 2] = el)}>
                    {step.title}
                  </h2>
                  <p ref={(el) => (textRefs.current[8 + i * 2] = el)}>
                    {step.content}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div className="img4">
              <img src={project.images[2]} alt="" />
            </div>
            <div className="img-container">
              <div className="img5">
                <img src={project.images[3]} alt="" />
              </div>
              <div className="img6">
                <img src={project.images[4]} alt="" />
              </div>
            </div>
            <div className="img-container">
              <div className="img7">
                <img src={project.images[5]} alt="" />
              </div>
              <div className="img8">
                <img src={project.images[6]} alt="" />
              </div>
            </div>
            <div className="img9">
              <img src={project.images[7]} alt="" />
            </div>
            <hr />
            <div className="detail4">
              <div className="left">
                <p>{project.sections.solution.heading}</p>
              </div>
              <div className="right">
                {project.sections.solution.paragraphs.map((para, i) => (
                  <p key={i}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
            <div className="img10">
              <img src={project.images[8]} alt="" />
            </div>
            <div className="img11">
              <img src={project.images[9]} alt="" />
            </div>
            <div className="img12">
              <img src={project.images[10]} alt="" />
            </div>
            <div className="img13">
              <img src={project.images[11]} alt="" />
            </div>
            <div className="img-container">
              <div className="img14">
                <img src={project.images[12]} alt="" />
              </div>
              <div className="img15">
                <img src={project.images[13]} alt="" />
              </div>
            </div>
            <div className="img16">
              <img src={project.images[14]} alt="" />
            </div>
            <div className="img-container">
              <div className="img17">
                <img src={project.images[15]} alt="" />
              </div>
              <div className="img18">
                <img src={project.images[16]} alt="" />
              </div>
            </div>
            <div className="img19">
              <img src={project.images[17]} alt="" />
            </div>
            <div className="detail5">
              <div className="left">
                <p>{project.sections.results.heading}</p>
              </div>
              <div className="right">
                <h1>
                  {project.sections.results.title}
                </h1>
                {project.sections.results.points.map((point, i) => (
                  <p key={i}>
                    • {point}
                  </p>
                ))}
              </div>
            </div>

            <div className="detail6">
              <div className="left">
                <p>{project.sections.help.heading}</p>
              </div>
              <div className="right">
                <h1>
                  {project.sections.help.intro}
                </h1>
                {project.sections.help.bullets.map((bullet, i) => (
                  <p key={i}>
                    • {bullet}
                  </p>
                ))}
                <h3>
                  {project.sections.help.conclusion}
                </h3>
              </div>
            </div>
            <hr />

            <p className="text">Next Project</p>
          </motion.div>

          {/* Next Project Navigation with Preloader */}
          <motion.div
            className="preview-projects"
            onClick={() => handlePreviewClick(nextProject.id)}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.98 }}
            style={{ 
              cursor: isNavigating ? 'default' : 'pointer',
              pointerEvents: isNavigating ? 'none' : 'auto'
            }}
          >
            <motion.img
              src={nextProject.img}
              alt={nextProject.title}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
            <div className="preview-project-details">
              <motion.h2
                style={{ cursor: "pointer" }}
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                {nextProject.title}
              </motion.h2>
              <p>{nextProject.description}</p>

              <motion.a
                href={nextProject.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit ↗
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer - Only show when preloader is complete */}
      {!showPreloader && <Footer />}
    </PageTransition>
  );
};

export default ProjectDetail;
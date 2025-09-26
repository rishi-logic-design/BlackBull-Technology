import React, { useEffect, useState } from "react";
import "./projects.scss";
import Footer from "../layout/Footer";
import { projectsData } from "../data/projectsData";
import ImageWrapper from "../components/projects/ImageWrapper";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../common/PageTransition";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import logoIcon from "../assets/img/arrow-link.svg";

// Register GSAP ScrollToPlugin
gsap.registerPlugin(ScrollToPlugin);

const Projects = () => {
  const [showMore, setShowMore] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0); // 👈 force scroll to top on page load
  }, []);

  // Project component with enhanced animations
  const ProjectCard = ({ project, className, index }) => (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{
        y: -10,
        transition: { duration: 0.3 },
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 + 0.2 }}
      >
        {project.tag}
      </motion.p>

      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
        <ImageWrapper src={project.img} alt={project.title} />
      </motion.div>

      <div className="bottom">
        <div className="bottom-content">
          <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
            <Link
              to={`/project/${project.id}`}
              onClick={(e) => handleProjectClick(project.id, e)}
            >
              {project.title}
            </Link>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            {project.description}
          </motion.p>
        </div>
        <motion.div
          className="logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 + 0.4 }}
          whileHover={{ scale: 1.1 }}
        >
          <img src={logoIcon} alt="arrow" />
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <PageTransition>
      <motion.div
        className="project-container"
        data-logo-theme="dark"
        id="projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="project-content">
          <motion.div
            className="project-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1>We create valuable brands, websites and applications</h1>
          </motion.div>

          {/* Project 1 - Full Width */}
          <ProjectCard
            project={projectsData[0]}
            className="project1"
            index={0}
          />

          {/* Project 2 & 3 - Half Width */}
          <motion.div
            className="projects"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[projectsData[1], projectsData[2]].map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={`project${i + 2}`}
                index={i + 1}
              />
            ))}
          </motion.div>

          {/* Project 4 - Full Width */}
          <ProjectCard
            project={projectsData[3]}
            className="project4"
            index={3}
          />

          {/* Project 5 & 6 - Half Width */}
          <motion.div
            className="projects1"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {[projectsData[4], projectsData[5]].map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={`project${i + 5}`}
                index={i + 4}
              />
            ))}
          </motion.div>

          {/* Project 7 - Full Width */}
          <ProjectCard
            project={projectsData[6]}
            className="project7"
            index={6}
          />

          {/* Show More Button */}
          <motion.div
            className="show-more-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {!showMore && (
              <motion.button
                className="show-more-button"
                onClick={() => setShowMore(true)}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                Show More ▼
              </motion.button>
            )}
          </motion.div>

          {/* Project 8 - Reveal on Show More */}
          <AnimatePresence>
            {showMore && (
              <motion.div
                className="project8"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {projectsData[7].tag}
                </motion.p>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <ImageWrapper
                    src={projectsData[7].img}
                    alt={projectsData[7].title}
                  />
                </motion.div>

                <div className="bottom">
                  <div className="bottom-content">
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Link
                        to={`/project/${projectsData[7].id}`}
                        onClick={(e) =>
                          handleProjectClick(projectsData[7].id, e)
                        }
                      >
                        {projectsData[7].title}
                      </Link>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {projectsData[7].description}
                    </motion.p>
                  </div>
                  <motion.div
                    className="logo"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <img src={logoIcon} alt="arrow" />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <Footer />
        </motion.div>
      </motion.div>
    </PageTransition>
  );
};

export default Projects;

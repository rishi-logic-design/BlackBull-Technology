import React, { useEffect, useRef, useState } from "react";
import "./navbar.scss";
import { gsap } from "gsap";
import img1 from "../assets/img/img1.jpg"
import img2 from "../assets/img/img2.jpg"
import img3 from "../assets/img/img3.jpg"
import img4 from "../assets/img/img4.jpg"

const links = [
  { name: "Home", img: img1 },
  { name: "About Us", img: img2 }, 
  { name: "Projects", img: img3 },
  { name: "Solutions", img: img4 },
];

const socials = ["Behance", "Dribble", "LinkedIn", "Instagram"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef(null);
  const menuContentRef = useRef(null);
  const overlayRef = useRef(null);
  const previewImgRef = useRef(null);
  const menuOpenRef = useRef(null);
  const menuCloseRef = useRef(null);

  const resetPreviewImage = () => {
    if (previewImgRef.current) {
      previewImgRef.current.innerHTML = "";
      const img = document.createElement("img");
      img.src = "/images/img.jpg";
      previewImgRef.current.appendChild(img);
    }
  };

  const animateMenuToggle = (open) => {
    gsap.to(open ? menuOpenRef.current : menuCloseRef.current, {
      x: open ? -5 : 5,
      y: open ? -10 : 10,
      rotation: open ? -5 : 5,
      opacity: 0,
      delay: 0.25,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(open ? menuCloseRef.current : menuOpenRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      delay: 0.5,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const openMenu = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(true);

    gsap.to(menuContentRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.25,
      opacity: 1,
      ease: "power4.inOut",
    });

    gsap.to(".link a, .social a", {
      y: "0%",
      opacity: "1",
      duration: 1,
      delay: 0.75,
      stagger: 0.1,
      ease: "power3.out",
    });

    gsap.to(overlayRef.current, {
      clipPath: "polygon(0% 0%,100% 0%,100% 175%,0% 100%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(true);
        setIsAnimating(false);
      },
    });
  };

  const closeMenu = () => {
    if (isAnimating || !isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(false);

    gsap.to(menuContentRef.current, {
      rotation: -15,
      x: -100,
      y: -100,
      scale: 1.5,
      duration: 1.25,
      opacity: 0.25,
      ease: "power4.inOut",
    });

    gsap.to(overlayRef.current, {
      clipPath: "polygon(0% 0%,100% 0%,100% 0%,0% 0%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(false);
        setIsAnimating(false);
        gsap.set(".link a, .social a", { y: "120%", opacity: 0.25 });
        resetPreviewImage();
      },
    });
  };

  const handleHover = (imgSrc) => {
    if (!isOpen || isAnimating || !previewImgRef.current) return;

    const newImg = document.createElement("img");
    newImg.src = imgSrc;
    newImg.style.opacity = 0;
    newImg.style.transform = "scale(1.25) rotate(10deg)";
    previewImgRef.current.appendChild(newImg);

    gsap.to(newImg, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.75,
      ease: "power2.out",
    });

    const imgs = previewImgRef.current.querySelectorAll("img");
    if (imgs.length > 3) {
      for (let i = 0; i < imgs.length - 3; i++) {
        previewImgRef.current.removeChild(imgs[i]);
      }
    }
  };

  return (
    <>
      <nav >
        <div className="logo">
          <a href="#">Black Bull</a>
        </div>
        <div className="menu-toggle" onClick={() => (isOpen ? closeMenu() : openMenu())}>
          <p id="menu-open" ref={menuOpenRef}>Menu</p>
          <p id="menu-close" ref={menuCloseRef}>Close</p>
        </div>
      </nav>

      <div className="menu-overlay" ref={overlayRef}>
        <div className="menu-content" ref={menuContentRef}>
          <div className="menu-items">
            <div className="col-lg">
              <div className="menu-preview-img" ref={previewImgRef}>
                <img src={img5} alt="default" />
              </div>
            </div>
            <div className="col-sm">
              <div className="menu-links">
                {links.map((link, i) => (
                  <div className="link" key={i}>
                    <a href="#" data-img={link.img} onMouseOver={() => handleHover(link.img)}>
                      {link.name}
                    </a>
                  </div>
                ))}
              </div>
              <div className="menu-socials">
                {socials.map((social, i) => (
                  <div className="social" key={i}>
                    <a href="#">{social}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="menu-footer">
            <div className="col-lg">
              <a href="#">Origin</a>
              <a href="#">Join signal</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

import React, { useEffect } from "react";
import "./footer.scss";
import { Link } from "react-router-dom";
import MagneticButton from "../common/MagneticButton";

const Footer = () => {
  return (
    <>
      <div className="footer-main">
        <div className="footer-contact">
          <p className="small-heading">Contact us</p>
          <Link to="/contact" className="footer-title">
            Do you have an idea?
            <br />
            Tell us
            <br />
            without obligation.
          </Link>
        </div>

        <div className="footer-nav">
          <ul>
            <MagneticButton>
              <a href="/">start</a>
            </MagneticButton>
            <MagneticButton>
              <a href="/about">About Us</a>
            </MagneticButton>
            <MagneticButton>
              <a href="/projects">Projects</a>
            </MagneticButton>
            <MagneticButton>
              <a href="/contact">Contact</a>
            </MagneticButton>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>© 2024 All rights reserved.</p>
          <div className="footer-contact-details">
            <span>WA: +51 974 614 436</span>
            <span>hello@digitalvistaconsulting.com</span>
          </div>
          <p>
            <a href="/privacy" className="privacy">
              Privacy Policies
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;

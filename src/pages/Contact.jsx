import React, { useEffect } from "react";
import "./contact.scss";
import Footer from "../layout/Footer";
import PageTransition from "../common/PageTransition";

const Contact = () => {
   useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (<>
  <div className="revealer"></div>
    <PageTransition>
      <div className="contact-page">
        <h1 className="heading">
          Let’s work together on what <br /> you really need
        </h1>

        <div className="contact-content">
          {/* Left: Form */}
          <form className="contact-form">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="E-mail" />
            <div className="row">
              <input type="text" placeholder="WhatsApp" />
              <input type="text" placeholder="Company Name" />
            </div>
            <textarea placeholder="My need is..." rows={4}></textarea>
            <button type="submit">
              We’re in touch! <span>➜➜</span>
            </button>
          </form>

          {/* Right: Info */}
          <div className="contact-info">
            <div className="section">
              <h3>Additional Questions</h3>
              <p>
                Write to us to discuss opportunities, or just to say hello. You
                can fill out the form or send us a message to:
              </p>
              <p>
                WhatsApp: +51 974 614 436 | hello@digitalvistaconsulting.com
              </p>
            </div>

            <div className="section">
              <h3>Next Steps</h3>
              <ul>
                <li>✔️ We will respond within 24 hours.</li>
                <li>✔️ We will sign an NDA if you request it.</li>
                <li>✔️ Access to dedicated industry specialists.</li>
              </ul>
            </div>
            
          </div>
        </div>
        <div className="contact-section">
          <div className="section">
            <h3>Contact</h3>
            <p>Ignacio Merino 1983, Lince - Lima, Peru</p>
            <p>+51 974 614 436 | hello@digitalvistaconsulting.com</p>
          </div>
          <div className="section2">
              <h3>Racing</h3>
              <p>
                DIVICO is always looking for great people eager to grow. If you
                think you’re the right fit, we have a place for you.
              </p>
              <p>talento@digitalvistaconsulting.com</p>
            </div>
        </div>

        <div className="footer-section">
          <Footer />
        </div>
      </div>
    </PageTransition>
    </>
  );
};

export default Contact;

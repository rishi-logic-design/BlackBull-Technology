import React, { useEffect, useRef } from "react";
import "./PrivacyAndPolicies.scss";
import PageTransition from "../../common/PageTransition";
import Footer from "../../layout/Footer";
import { motion } from "framer-motion";

const contentVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
  },
};

const PrivacyAndPolicies = () => {
  return (
    <PageTransition>
      <motion.div
        className="privacy"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="privacy__container">
          <h1 className="privacy__title">Privacy Policy</h1>
          <p className="privacy__intro">
            Welcome to Digital Vista Consulting (DIVICO). By using our website,
            you agree to abide by the following terms and conditions. If you
            disagree with any part of these terms, we recommend that you do not
            use our website.
          </p>

          <section className="privacy__section">
            <h2 className="privacy__heading">1. General</h2>
            <p className="privacy__text">
              Digital Vista Consulting offers digital consulting and development
              services. By accessing our website, you acknowledge that the
              content on this site is for informational purposes only and is
              subject to change without notice.
            </p>
          </section>

          <section className="privacy__section">
            <h2 className="privacy__heading">2. Use of the Site</h2>
            <p className="privacy__text">
              Access to and use of this website is temporary and may be
              restricted without prior notice. Any misuse of the site,
              including, but not limited to, attempting unauthorized access to
              our systems or servers, or uploading or distributing viruses that
              may impair the functionality of the site, is prohibited.
            </p>
          </section>

          <section className="privacy__section">
            <h2 className="privacy__heading">3. Intellectual Property</h2>
            <p className="privacy__text">
              All website content, including text, graphics, logos, images, and
              software, is the property of Digital Vista Consulting and is
              protected by copyright and intellectual property laws.
              Reproduction, copying, or redistribution of the content is
              prohibited without the company's express consent.
            </p>
          </section>

          <section className="privacy__section">
            <h2 className="privacy__heading">4. Personal Information</h2>
            <p className="privacy__text">
              We respect your privacy and are committed to protecting any
              personal information you provide. Please refer to our full Privacy
              Policy for detailed information on how we collect, use, and
              safeguard your data.
            </p>
          </section>
          <section className="privacy__section">
            <h2 className="privacy__heading">5. Links to Third Parties</h2>
            <p className="privacy__text">
              This site may contain links to other websites operated by third
              parties. Digital Vista Consulting is not responsible for the
              content or privacy practices of these third-party sites.
            </p>
          </section>
          <section className="privacy__section">
            <h2 className="privacy__heading">6. Limitation of Liability</h2>
            <p className="privacy__text">
              Digital Vista Consulting will not be liable for any damage or
              loss, whether direct or indirect, arising from the use or
              inability to use our website or the services offered therein. We
              do not guarantee that the site will be error-free or
              uninterrupted.
            </p>
          </section>
          <section className="privacy__section">
            <h2 className="privacy__heading">7. Modifications</h2>
            <p className="privacy__text">
              Digital Vista Consulting reserves the right to modify these terms
              at any time. Modifications will be effective upon posting on this
              site. It is the user's responsibility to review the terms
              periodically.
            </p>
          </section>
          <section className="privacy__section">
            <h2 className="privacy__heading">8. Applicable Legislation</h2>
            <p className="privacy__text">
              These terms and conditions are governed by the laws of Peru, and
              any dispute will be subject to the exclusive jurisdiction of the
              courts of Lima.
            </p>
          </section>
        </div>
      </motion.div>
      <Footer />
    </PageTransition>
  );
};

export default PrivacyAndPolicies;

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./toDoList.scss";

const faqData = [
  {
    question: "How can we start collaborating?",
    answer:
      "It all starts with a conversation. Contact us to schedule an introductory meeting where we'll define the scope, prepare an estimate, and establish the next steps to begin the collaboration.",
  },
  {
    question: "What information do you need to prepare a proposal?",
    answer: "We usually need your goals, timeline, and budget to give an accurate estimate.",
  },
  {
    question: "How do you structure your projects?",
    answer: "We use agile methodology, working in sprints with regular reviews and feedback.",
  },
  {
    question: "How do you manage communication during the project?",
    answer: "We stay in touch via Slack, Zoom, and regular check-ins.",
  },
  {
    question: "Do you offer design solutions for complex business cases (B2B)?",
    answer: "Yes, our team specializes in scalable, custom B2B UI/UX and systems design.",
  },
  {
    question: "What is the estimated time for a design project?",
    answer: "It depends on the scope, but typically 4-6 weeks for MVP design.",
  },
];


export default function ToDoList() {
  const [openIndex, setOpenIndex] = useState(-1);
  motion
  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-left">
          <h2>
            Frequently Asked <br />
            Questions
          </h2>
        </div>
        <div className="faq-right">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className="faq-item" key={index}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{item.question}</span>
                  <motion.div
                    className="custom-icon"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.span
                      className="horizontal"
                      animate={{ rotate: isOpen ? 0 : 0 }}
                    />
                    <motion.span
                      className="vertical"
                      animate={{ scaleY: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <p>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="faq-divider" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

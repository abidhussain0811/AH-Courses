import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa"; // Minimal triangle arrow icon
import "../Css/Faqs.css";

export default function Faqs() {
  // Track which item index is currently expanded
  const [activeIndex, setActiveIndex] = useState(null);

  // FAQ structured data list matching your snapshot
  const faqData = [
    {
      question: "Q. Registration : From where to signup/register on Learn Easy?",
      answer: "A. To register, simply click on the 'REGISTER NOW' or 'REGISTER' button in the top menu bar, fill in your full name, email address, phone number, choose a password, and submit the form."
    },
    {
      question: "Q. Registration : I am unable to register page keep on refreshing?",
      answer: "A. This usually happens due to a browser cache conflict or internet connection lag. Please try clearing your browser cookies/cache, or try using Incognito / Private browsing mode to register."
    },
    {
      question: "Q. Registration : I am getting \"Username Already Exist\" Error?",
      answer: "A. This error means that the email address you are entering is already linked with an active account. Please try logging in directly, or click 'Forgot Password' if you cannot remember your credentials."
    },
    {
      question: "Q. Login : How to login / sign in on Learn Easy after creating account?",
      answer: "A. Click the 'LOGIN' link in the top bar or home screen buttons, enter your registered email address along with your secure password, and click the log in action button."
    },
    {
      question: "Q. Login : I am unable to sign in getting no error?",
      answer: "A. Please verify that JavaScript is enabled inside your browser settings and check that your email text format is correct. Alternatively, double-check that Caps Lock is off while typing your password."
    },
    {
      question: "Q. Blocked : i am getting Wordfence block page?",
      answer: "A. A Wordfence block occurs if our firewall detects multiple rapid invalid attempts or automated traffic from your IP. Please wait 15-20 minutes, disconnect any active proxy/VPN services, and refresh the screen."
    },
     {
      question: "Q. Account Activation : I did not get any account activation email so how can I activate my account?",
      answer: "A. Please check your 'Spam' or 'Junk' folder first, as activation emails sometimes land there. If it's still missing, log in to your account and click the 'Resend Activation Email' link, or reach out to our support team for manual verification."
    },
    {
      question: "Q. Account Activation : I am getting error activation key is invalid?",
      answer: "A. An invalid key error usually means the activation link has expired (they are typically valid for 24 hours) or it has already been used. Try requesting a new link by visiting the login screen or checking if your account is already active."
    },
    {
      question: "Q. Course : Why courses are still locked when I have cleared Freelancing mandatory course?",
      answer: "A. Once you complete the mandatory Freelancing course, our database can take up to 5-10 minutes to update your profile permissions. Try logging out of your dashboard, clearing your browser tabs, and logging back in to force a state refresh."
    },
    {
      question: "Q. Course : I am getting white screen when I am trying to continue course or open dashboard?",
      answer: "A. A blank white screen points to a temporary browser layout crash or ad-blocker conflict. Try turning off tracking protection / ad-blockers for our site, or update your web browser to its latest version to resolve runtime glitches."
    },
    {
      question: "Q. Course : How to enroll on a course?",
      answer: "A. Navigate to the 'ALL COURSES' tab via the top menu, browse through the listings, select the course you want to study, and click the bright red 'TAKE THIS COURSE' button to immediately enroll for free."
    },
    {
      question: "Q. Course : I am unable to open the next lecture/video it is locked?",
      answer: "A. Lectures open progressively. You must watch the current video lecture completely until the very last second and pass any matching lesson quiz tasks before the learning path unlocks the next module."
    },
    {
      question: "Q. Course : How can I view completed course again?",
      answer: "A. All completed courses remain permanently accessible to you. Simply open your Student Dashboard area, switch over to the 'Completed Courses' history tab, and select any course banner to review the lectures anytime."
    },
    {
      question: "Q. Forgot Password : How to reset password, I did not receive the email?",
      answer: "A. Ensure you entered the exact email address you used during signup. If the message doesn't appear in your main inbox or spam filter within 15 minutes, click the request button again or contact helpdesk administration directly."
    }
  ];

  // Toggle function to expand or collapse accordion items
  const toggleFaq = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Collapse if clicked again
    } else {
      setActiveIndex(index); // Expand clicked item
    }
  };

  return (
    <div className="faqs-page-container">
      
      {/* --- RED HERO BANNER BREADCRUMB HEADER --- */}
      <section className="faqs-hero-banner">
        <div className="faqs-hero-content">
          <nav className="breadcrumb-nav">
            <Link to="/" className="breadcrumb-link">HOME</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">FREQUENTLY ASKED QUESTIONS</span>
          </nav>
          <h1 className="faqs-main-heading">Frequently Asked Questions</h1>
        </div>
      </section>

      {/* --- ACCORDION CORE CONTAINER --- */}
      <section className="faqs-accordion-section">
        <div className="faqs-accordion-wrapper">
          
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-accordion-item ${isOpen ? "faq-open" : ""}`}
              >
                {/* Clickable Header Bar */}
                <div 
                  className="faq-item-header" 
                  onClick={() => toggleFaq(index)}
                >
                  <FaPlay className="faq-toggle-arrow-icon" />
                  <span className="faq-question-text">{faq.question}</span>
                </div>

                {/* Smooth Sliding Dropdown Answer Panel */}
                <div className="faq-item-answer-panel">
                  <div className="faq-answer-inner-content">
                    <p>{faq.answer}</p>
                  </div>
                </div>

              </div>
            );
          })}

        </div>
      </section>

    </div>
  );
}

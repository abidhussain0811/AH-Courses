import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useContactStore } from "../store/useContactStore"; // Adjust path if needed
import "../Css/Contact.css";

export default function Contact() {
  // Extract state and actions from our Zustand store
  const { formData, updateField, resetForm, isSubmitting, submissionMessage, setSubmitting, setSubmissionMessage } = useContactStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.email || !formData.phone) {
      setSubmissionMessage("Please fill in all required data fields marked with *");
      return;
    }

    setSubmitting(true);
    setSubmissionMessage("");

    // Simulate backend API post processing trigger animation loop
    setTimeout(() => {
      setSubmitting(false);
      setSubmissionMessage("Thank you! Your message has been sent successfully.");
      resetForm();
    }, 1500);
  };

  return (
    <div className="contact-page-container">
      
      {/* --- RED HERO BANNER BREADCRUMB HEADER --- */}
      <section className="contact-hero-banner">
        <div className="contact-hero-content">
          <nav className="breadcrumb-nav">
            <Link to="/" className="breadcrumb-link">HOME</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">CONTACT US</span>
          </nav>
          <h1 className="contact-main-heading">Contact Us</h1>
        </div>
      </section>

      {/* --- TWO COLUMN FORM & DETAILS WORKSPACE --- */}
      <section className="contact-body-section">
        <div className="contact-body-wrapper">
          
          {/* LEFT CONTAINER SIDE: MESSAGE FORM CARD */}
          <div className="contact-form-card">
            <h2 className="card-title">Message Us</h2>
            
            {submissionMessage && (
              <div className={`form-alert-strip ${submissionMessage.includes("successfully") ? "success" : "error"}`}>
                {submissionMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-core-form">
              
              {/* Name Fields Row Container */}
              <div className="form-row-grid twin-columns">
                <div className="form-input-group">
                  <label>Name <span className="req-star">*</span></label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    required
                  />
                  <span className="input-sublabel">First</span>
                </div>
                <div className="form-input-group label-spacer-adjust">
                  <label className="desktop-hidden-label">Last Name</label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                  />
                  <span className="input-sublabel">Last</span>
                </div>
              </div>

              {/* Email and Phone Twin Row Container */}
              <div className="form-row-grid twin-columns">
                <div className="form-input-group">
                  <label>Email <span className="req-star">*</span></label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                  />
                </div>
                <div className="form-input-group">
                  <label>Phone <span className="req-star">*</span></label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Text Area Input block */}
              <div className="form-input-group full-width-row">
                <label>Message</label>
                <textarea 
                  rows="6" 
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                ></textarea>
              </div>

              {/* Action Submit form handle button */}
              <button type="submit" className="contact-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Submit"}
              </button>

            </form>
          </div>

          {/* RIGHT CONTAINER SIDE: CONTACT DETAILS INFORMATION */}
          <div className="contact-details-sidebar">
            <h2 className="details-main-title">Contact Details</h2>

            {/* Info Point 1 */}
            <div className="info-detail-block">
              <span className="info-badge-label color-red">Phone</span>
              <p className="info-main-text">+92 (326) 8163279</p>
            </div>

            {/* Info Point 2 */}
            <div className="info-detail-block">
              <span className="info-badge-label color-red">Email</span>
              <p className="info-main-text text-lowercase">info@learneasy.pk</p>
            </div>

            {/* Info Point 3 */}
            <div className="info-detail-block">
              <span className="info-badge-label color-red">Address Head Office</span>
              <p className="info-main-text address-line-style">
                Main Defence Ave, Sector a DHA Phase 1, Islamabad
              </p>
            </div>

            {/* Social Anchor List Row links */}
            <div className="info-detail-block social-wrapper-row">
              <span className="info-badge-label color-blue">Follow Us</span>
              <div className="social-icons-strip">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-circle-anchor bg-fb">
                  <FaFacebookF />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-circle-anchor bg-insta">
                  <FaInstagram />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-circle-anchor bg-link">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

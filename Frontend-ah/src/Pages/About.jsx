import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Missionimg from '../assets/Missionimg.jpg';
import Visionimg from '../assets/Visionimg.jpg';
import Aboutimg1 from '../assets/Aboutimg1.jpg';
import Aboutimg2 from '../assets/Aboutimg2.jpg';
import Aboutimg3 from '../assets/Aboutimg3.jpg';
import "../Css/About.css";

// Reusable Custom Counter Hook (Library-free, crash-proof animated tracking)
function useAboutCounter(endValue, duration = 2000) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = parseFloat(endValue);
          if (start === end) return;

          const totalMilliseconds = duration;
          const frameRate = 1000 / 60; // Smooth 60 FPS translation curve
          const totalFrames = Math.round(totalMilliseconds / frameRate);
          let currentFrame = 0;

          const counterInterval = setInterval(() => {
            currentFrame++;
            // Smooth ease-out curve parameters
            const progress = currentFrame / totalFrames;
            const easeOutProgress = 1 - Math.pow(1 - progress, 3); 
            const currentCount = start + (end - start) * easeOutProgress;

            if (currentFrame >= totalFrames) {
              setCount(end);
              clearInterval(counterInterval);
            } else {
              setCount(currentCount);
            }
          }, frameRate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [endValue, duration, hasAnimated]);

  return { count, elementRef };
}

export default function About() {
  // Initialize dynamic count triggers for individual metrics
  const freelancersCount = useAboutCounter(15000, 2000);
  const coursesCount = useAboutCounter(19, 2000);
  const chaptersCount = useAboutCounter(9, 2000);

  return (
    <div className="about-page-container">
      
      {/* --- RED BANNER BREADCRUMB HEADER --- */}
      <section className="about-hero-banner">
        <div className="about-hero-content">
          <nav className="breadcrumb-nav">
            <Link to="/" className="breadcrumb-link">HOME</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">ABOUT US</span>
          </nav>
          <h1 className="about-main-heading">About Us</h1>
        </div>
      </section>

      {/* --- CORE CONTENT AREA --- */}
      <section className="about-body-content">
        <div className="about-body-wrapper">
          
          <h2 className="about-subheading-title">
            Are you looking to excel in tech and innovation?
          </h2>

          <div className="about-text-paragraphs">
            <p className="about-desc-para">
              As a leading IT company, we're dedicated to empowering individuals and startups with cutting-edge training, expert mentorship, and vibrant workspaces across Pakistan.
            </p>
            <p className="about-desc-para">
              Innovista focuses on high-demand fields like AI, ML, Data Science, Cybersecurity, DevOps, and Game Development, offering hands-on learning and resources to help Pakistani Youth build future-ready skills and launch impactful projects.
            </p>
          </div>

        </div>
      </section>

      {/* --- MISSION & VISION SECTION --- */}
      <section className="mission-vision-container">
        <div className="mission-vision-grid">
          
          <div className="mv-card">
            <div className="mv-image-box">
              <img 
                src={Missionimg} 
                alt="Our Mission" 
                className="mv-img"
              />
            </div>
            <h3 className="mv-title">Our Mission</h3>
            <div className="mv-text-content">
              <p>Creating limitless opportunities to fuel innovation and economic growth in Pakistan.</p>
              <p>Dive into a thriving ecosystem built for growth, where you can seize every opportunity in the digital economy.</p>
            </div>
          </div>

          <div className="mv-card">
            <div className="mv-image-box">
              <img 
                src={Visionimg}
                alt="Our Vision" 
                className="mv-img"
              />
            </div>
            <h3 className="mv-title">Our Vision</h3>
            <div className="mv-text-content">
              <p>Contributing in Pakistan's digital transformation with a network of vibrant tech hubs across every major city.</p>
              <p>We're building a powerhouse of collaboration and innovation to fuel the tech sector's growth.</p>
            </div>
          </div>

        </div>
      </section>

      {/* --- GALLERY & ANIMATED STATS SECTION --- */}
      <section className="about-stats-gallery-section">
        <div className="stats-gallery-wrapper">
          
          <div className="about-images-grid">
            <div className="about-img-frame">
              <img src={Aboutimg1} alt="Training Workspace" />
            </div>
            <div className="about-img-frame">
              <img src={Aboutimg2} alt="Students Working" />
            </div>
            <div className="about-img-frame">
              <img src={Aboutimg3} alt="Vibrant Event Auditorium" />
            </div>
          </div>

          <div className="numbers-showcase-container">
            <div className="numbers-sidebar-title">
              <h2>Numbers Speak for <br />Themselves</h2>
            </div>

            <div className="numbers-metrics-grid">
              
              {/* Animated Freelancers Counter */}
              <div className="metric-node-box" ref={freelancersCount.elementRef}>
                <span className="metric-large-number">
                  {Math.floor(freelancersCount.count).toLocaleString()}+
                </span>
                <p className="metric-label-text">Freelancers</p>
              </div>

              {/* Animated Courses Counter */}
              <div className="metric-node-box" ref={coursesCount.elementRef}>
                <span className="metric-large-number">
                  {Math.floor(coursesCount.count)}+
                </span>
                <p className="metric-label-text">Courses</p>
              </div>

              {/* Animated Co-Working Chapters Counter */}
              <div className="metric-node-box" ref={chaptersCount.elementRef}>
                <span className="metric-large-number">
                  {Math.floor(chaptersCount.count)}+
                </span>
                <p className="metric-label-text">Co-Working Chapters</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

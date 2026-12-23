import React, { useState, useEffect, useRef } from "react";
import "../Css/Home.css"; 

// Import useNavigate hook from react-router-dom
import { useNavigate } from "react-router-dom"; 
import { FaUserCheck, FaAward, FaChalkboardTeacher, FaRegListAlt, FaRibbon, FaUserTie, FaClock, FaShieldAlt, FaSignInAlt } from "react-icons/fa";
import { FiArrowRightCircle } from "react-icons/fi";

// Custom Counter Hook (Library free & Crash-proof)
function useAnimatedCounter(endValue, duration = 2000) {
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

          const totalMiliseconds = duration;
          const frameRate = 1000 / 60; // 60 FPS
          const totalFrames = Math.round(totalMiliseconds / frameRate);
          let currentFrame = 0;

          const counterInterval = setInterval(() => {
            currentFrame++;
            // Smooth ease-out animation curve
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

export default function Home() {
  // Initialize the routing navigation function
  const navigate = useNavigate();

  // Individual tracking states for animations
  const coursesCounter = useAnimatedCounter(21, 2000);
  const studentsCounter = useAnimatedCounter(85000, 2000);
  const accessCounter = useAnimatedCounter(100, 2000);
  const ratingCounter = useAnimatedCounter(4.9, 2000);

  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            AH-Courses <span className="text-red">Learn Easy</span>
          </h1>
          <h2 className="hero-subtitle">
            Offers Online Course With <span className="text-yellow">Free Certificate</span> in Pakistan
          </h2>
          <div className="hero-description">
            <p>Advance your career with high-quality courses taught by industry experts.</p>
            <p className="bold-text">Learn at your own pace, anytime, anywhere.</p>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="features-container">
        <div className="features-content">
          <div className="cards-grid">
            <div className="feature-card">
              <div className="icon-circle"><FaUserCheck className="feature-icon" /></div>
              <p className="card-text">Free access to professional courses</p>
            </div>
            <div className="feature-card">
              <div className="icon-circle"><FaAward className="feature-icon" /></div>
              <p className="card-text">Free certificates upon completion</p>
            </div>
            <div className="feature-card">
              <div className="icon-circle"><FaChalkboardTeacher className="feature-icon" /></div>
              <p className="card-text">Learn from Pakistan's top instructors</p>
            </div>
          </div>

          {/* --- ACTION BUTTONS (REDUX & NEST FIXES) --- */}
          <div className="action-buttons">
            <button className="btn btn-red" onClick={() => navigate("/courses")}>
              BROWSE COURSES <FiArrowRightCircle className="btn-icon" />
            </button>
            
            <button className="btn btn-white" onClick={() => navigate("/register")}>
              <FaRegListAlt className="btn-icon-left" /> REGISTER NOW
            </button>

            <button className="btn btn-outline-white" onClick={() => navigate("/login")}>
              <FaSignInAlt className="btn-icon-left" /> LOGIN
            </button>
          </div>
        </div>
      </section>

      {/* --- ABOUT INTRO SECTION --- */}
      <section className="about-intro-container">
        <div className="about-card">
          <p className="about-text">
            Are you ready to upgrade your skills and build a successful future? At <strong>LearnEasy.pk</strong>, we offer a wide range of free online courses in Pakistan with certificates, helping students, professionals, and beginners achieve their goals without any cost. Whether you want to start a <span className="highlight-yellow">freelancing career</span>, master <span className="highlight-yellow">digital marketing</span>, learn <span className="highlight-yellow">programming</span>, or improve your <span className="highlight-yellow">writing skills</span>, our courses are designed to make learning easy and accessible for everyone.
          </p>
        </div>
      </section>

      {/* --- WHY CHOOSE US & STATS SECTION --- */}
      <section className="benefits-section">
        <div className="benefits-content">
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="b-icon-box bg-green"><FaRibbon /></div>
              <h3>Free Certificates</h3>
              <p>Earn official certificates upon course completion to boost your professional credentials and showcase your skills</p>
            </div>

            <div className="benefit-card">
              <div className="b-icon-box bg-blue"><FaUserTie /></div>
              <h3>Expert Instructors</h3>
              <p>Learn from Pakistan's top industry professionals with real-world experience and proven expertise</p>
            </div>

            <div className="benefit-card">
              <div className="b-icon-box bg-purple"><FaClock /></div>
              <h3>Flexible Learning</h3>
              <p>Study at your own pace with 24/7 access to course materials and comprehensive resources</p>
            </div>
          </div>

          {/* Bottom Dark Stats Strip */}
          <div className="stats-strip">
            <div className="stats-header">
              <FaShieldAlt className="shield-icon" /> Trusted by thousands
            </div>

            <div className="stats-grid">
              
              <div className="stat-item" ref={coursesCounter.elementRef}>
                <h2 className="text-red-stat">
                  {Math.floor(coursesCounter.count)}+
                </h2>
                <p>Free Courses</p>
              </div>

              <div className="stat-item" ref={studentsCounter.elementRef}>
                <h2 className="text-blue-stat">
                  {Math.floor(studentsCounter.count).toLocaleString()}+
                </h2>
                <p>Students</p>
              </div>

              <div className="stat-item" ref={accessCounter.elementRef}>
                <h2 className="text-green-stat">
                  {Math.floor(accessCounter.count)}%
                </h2>
                <p>Free Access</p>
              </div>

              <div className="stat-item" ref={ratingCounter.elementRef}>
                <h2 className="text-yellow-stat">
                  {ratingCounter.count.toFixed(1)} ★
                </h2>
                <p>Rating</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}

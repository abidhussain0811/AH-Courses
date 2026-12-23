import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCourseStore } from "../store/useCourseStore";
import { FaUserTie, FaSearch, FaChevronDown, FaTimes, FaSlidersH } from "react-icons/fa";

// 1. ✔ IMPORTED: Adding the secure download gated button controller link
import ProtectedDownloadButton from "../Component/ProtectedDownloadButton";

import "../Css/AllCourses.css";

export default function AllCourses() {
  const { courses, fetchCourses, isLoading } = useCourseStore();
  const location = useLocation();

  // Search & Filter local component states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInstructors, setSelectedSelectedInstructors] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    if (typeof fetchCourses === "function") fetchCourses();
  }, [fetchCourses]);

  // Intercept global navbar search queries automatically on load
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const globalSearch = params.get("search");
    if (globalSearch) {
      setSearchQuery(globalSearch);
    }
  }, [location.search]);

  // Generate unique clean instructor arrays dynamically directly from your MongoDB objects data
  const dynamicInstructorsList = Array.from(
    new Set(courses.map((c) => c.author || "Unknown Instructor"))
  ).filter(Boolean);

  // Toggle dynamic checklist entries
  const handleInstructorCheck = (instructor) => {
    if (selectedInstructors.includes(instructor)) {
      setSelectedSelectedInstructors(selectedInstructors.filter((i) => i !== instructor));
    } else {
      setSelectedSelectedInstructors([...selectedInstructors, instructor]);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedSelectedInstructors([]);
    setSortOption("");
  };

  // ENGINE: Filter and sort algorithm computations combined
  const processedCourses = courses
    .filter((course) => {
      const matchSearch = 
        course.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchInstructor = 
        selectedInstructors.length === 0 || 
        selectedInstructors.includes(course.author || "Unknown Instructor");

      return matchSearch && matchInstructor;
    })
    .sort((a, b) => {
      if (sortOption === "title-asc") return a.title.localeCompare(b.title);
      if (sortOption === "title-desc") return b.title.localeCompare(b.title);
      return 0; // Default unordered sequence pipeline fallback
    });

  return (
    <div className="all-courses-viewport">
      
      {/* --- RED BANNER HERO TOP BAR HEADER --- */}
      <section className="courses-hero-banner">
        <div className="courses-hero-content">
          <h1 className="courses-main-banner-title">All Courses</h1>
        </div>
      </section>

      {/* --- CONTROL UTILITY MANAGEMENT RIBBON STRIP --- */}
      <section className="courses-filter-utility-ribbon">
        <div className="utility-ribbon-wrapper">
          
          {/* Close/Open filter screen toggles layout button */}
          <button 
            className={`toggle-sidebar-filter-btn ${!showSidebar ? "collapsed-state" : ""}`}
            onClick={() => setShowSidebar(!showSidebar)}
          >
            {showSidebar ? (
              <>Close Filters <FaTimes className="btn-icon-right" /></>
            ) : (
              <>Show Filters <FaSlidersH className="btn-icon-right" /></>
            )}
          </button>

          {/* Core Central Typing Input Filter bar */}
          <div className="ribbon-search-input-wrapper">
            <input 
              type="text" 
              placeholder="Type to search" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ribbon-search-field"
            />
            <FaSearch className="ribbon-search-magnifier-icon" />
          </div>

          {/* Sort Selection Actions Dropdown options list */}
          <div className="ribbon-sort-dropdown-container">
            <select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
              className="ribbon-select-node"
            >
              <option value="">Select Option</option>
              <option value="title-asc">Alphabetical (A-Z)</option>
              <option value="title-desc">Alphabetical (Z-A)</option>
            </select>
            <FaChevronDown className="dropdown-chevron-marker-overlay" />
          </div>

        </div>
      </section>

      {/* --- CORE WORKSPACE DATA GRID LAYOUT --- */}
      <section className="courses-workspace-section">
        <div className="courses-workspace-wrapper">
          
          {/* LEFT SIDEBAR CONTROLLER PANEL BLOCK */}
          {showSidebar && (
            <aside className="instructor-filter-sidebar-aside">
              <div className="sidebar-filter-box-block">
                <h4 className="sidebar-box-title">Instructor</h4>
                <div className="sidebar-checkbox-scroll-stack">
                  {dynamicInstructorsList.map((instructor, idx) => (
                    <label key={idx} className="sidebar-custom-checkbox-row">
                      <input 
                        type="checkbox" 
                        checked={selectedInstructors.includes(instructor)}
                        onChange={() => handleInstructorCheck(instructor)}
                      />
                      <span className="checkbox-visual-box"></span>
                      <span className="checkbox-label-text-node">{instructor}</span>
                    </label>
                  ))}
                  {dynamicInstructorsList.length === 0 && (
                    <p className="sidebar-empty-prompt">No active authors loaded.</p>
                  )}
                </div>
              </div>
            </aside>
          )}

          {/* RIGHT GRID CONTAINER SIDE: LIVE RECORDS CARDS REPOSITORY */}
          <main className={`courses-cards-grid-display-main ${!showSidebar ? "full-width-grid" : ""}`}>
            {isLoading ? (
              <div className="grid-loading-fallback-prompt">Syncing live MongoDB records pipeline...</div>
            ) : processedCourses.length === 0 ? (
              <div className="grid-empty-fallback-prompt">
                <h3>No courses match your active search terms setup filters.</h3>
                <button onClick={clearAllFilters} className="clear-filters-fallback-btn">Reset All Settings</button>
              </div>
            ) : (
              <div className="all-courses-cards-responsive-grid">
                {processedCourses.map((course) => (
                  <div key={course._id || course.id} className="course-interactive-card-element">
                    
                    <div className="course-card-graphic-banner-frame">
                      <img src={course.image} alt={course.title} className="course-card-img-element" loading="lazy" />
                    </div>

                    <div className="course-card-meta-details-body">
                      <div className="course-card-author-metadata-row">
                        <FaUserTie style={{ color: "#ff2d20", marginRight: "6px" }} />
                        <span>{course.author || "Expert Instructor"}</span>
                      </div>
                      
                      <h3 className="course-card-title-text-header">{course.title}</h3>
                      <p className="course-card-short-summary-desc-paragraph">{course.description}</p>
                      
                      {/* 2. 🔥 FIXED GATED BOUND: Replaced raw anchor links with your custom lock button */}
                      <div style={{ marginTop: "15px", width: "100%" }}>
                        <ProtectedDownloadButton 
                          targetCloudUrl={course.cloudLink} 
                          label="ACCESS LECTURES RESOURCES" 
                        />
                      </div>
                      
                      <span className="course-card-baseline-free-tag-badge">FREE ONLINE ACCREDITATION</span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </main>

        </div>
      </section>
      
    </div>
  );
}

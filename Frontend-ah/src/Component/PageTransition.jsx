import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../Css/PageTransition.css";

export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // 1. Bring up the loading animation veil screen when page path changes
    setIsLoading(true);
    
    // 2. Change the page component behind the overlay halfway through the transition
    const dataTimer = setTimeout(() => {
      setDisplayChildren(children);
      window.scrollTo(0, 0); // Reset page height to top
    }, 400);

    // 3. Slide the curtain away once the routing cycles complete cleanly
    const exitTimer = setTimeout(() => {
      setIsLoading(false);
    }, 900);

    return () => {
      clearTimeout(dataTimer);
      clearTimeout(exitTimer);
    };
  }, [location.pathname, children]);

  return (
    <div className="transition-viewport-root">
      
      {/* --- FULL SCREEN LOAD VEIL OVERLAY --- */}
      <div className={`custom-transition-veil ${isLoading ? "veil-visible" : ""}`}>
        
        {/* RECONSTRUCTED NEON GRADIENT LOADER */}
        <div className="loader">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <defs>
              <mask id="clipping">
                <polygon points="0,0 100,0 100,100 0,100" fill="black"></polygon>
                <polygon points="25,25 75,25 50,75" fill="white"></polygon>
                <polygon points="50,25 75,75 25,75" fill="white"></polygon>
                <polygon points="35,35 65,35 50,65" fill="white"></polygon>
                <polygon points="35,35 65,35 50,65" fill="white"></polygon>
                <polygon points="35,35 65,35 50,65" fill="white"></polygon>
                <polygon points="35,35 65,35 50,65" fill="white"></polygon>
              </mask>
            </defs>
          </svg>
          <div className="box"></div>
        </div>

      </div>

      {/* Main children route page view container */}
      <div className={`route-fade-frame ${isLoading ? "content-dimmed" : ""}`}>
        {displayChildren}
      </div>

    </div>
  );
}

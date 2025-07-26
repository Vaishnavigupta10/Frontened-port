
import React, { useState, useEffect } from "react";
import { Typography } from "@material-ui/core";
import "./SideNavbar.css";
// ...existing code...


export const SideNavbar = () => {
  // Use 1024px breakpoint for sidebar/SpeedDial switch
  const [isCompact, setIsCompact] = useState(window.innerWidth <= 1024);
  const [activeNav, setActiveNav] = useState('#');

  useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth <= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isCompact ? null : (
        <nav>
            <button 
              onClick={() => setActiveNav('#')}
              className={activeNav === '#' ? 'active' : ''}
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
            >
              <Typography>
                Home
              </Typography>
            </button>
            <a href="#skills"
              onClick={() => setActiveNav('#skills')}
              className={activeNav === '#skills' ? 'active' : ''}
            >
              <Typography>
                Skills
              </Typography>
            </a>
            <a href="#works"
              onClick={() => setActiveNav('#works')}
              className={activeNav === '#works' ? 'active' : ''}
            >
              <Typography>
                Projects
              </Typography>
            </a>
            <a href="#about" 
              onClick={() => setActiveNav('#about')}
              className={activeNav === '#about' ? 'active' : ''}
            >
              <Typography>
                About
              </Typography>
            </a>
            <a href="#contact"
              onClick={() => setActiveNav('#contact')}
              className={activeNav === '#contact' ? 'active' : ''}
            >
              <Typography>
                Contact
              </Typography>
            </a>
          </nav>
        
      )}
    </>
  );
};
// ...existing code...
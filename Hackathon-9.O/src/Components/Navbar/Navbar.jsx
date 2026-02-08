import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/csiLogo.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faInfoCircle, faUserPlus, faQuestionCircle, faClock, faPhoneAlt } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [visibilityStatus, setVisibilityStatus] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Add or remove the 'no-scroll' class when the menu visibility changes
    if (visibilityStatus) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }, [visibilityStatus]);

  // Toggle the mobile menu
  const toggleMenu = () => {
    setVisibilityStatus(!visibilityStatus);
  };

  // Close the mobile menu
  const closeMenu = () => {
    setVisibilityStatus(false);
  };

  // start with no active item so Home isn't highlighted by default
  const [activePath, setActivePath] = useState("");
  const [animatingPath, setAnimatingPath] = useState(null);

  const handleNavClick = (path) => {
    // start roll animation
    setAnimatingPath(path);
    // after animation finishes, set final active state
    const duration = 500; // ms (matches CSS 0.5s)
    setTimeout(() => {
      setAnimatingPath(null);
      setActivePath(path);
    }, duration);
  };

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="logo">
          <img src={logo} alt="Brand Logo" className="logo-img" />
        </div>

        <div className="nav-links">
          <Link to="/" className={`nav-item ${activePath === "/" ? "active" : ""} ${animatingPath === "/" ? "animating" : ""}`} onClick={() => handleNavClick("/") }>
            <span className="label"><b>Home</b></span>
          </Link>
          <Link to="/about" className={`nav-item ${activePath === "/about" ? "active" : ""} ${animatingPath === "/about" ? "animating" : ""}`} onClick={() => handleNavClick("/about") }>
            <span className="label"><b>About</b></span>
          </Link>
          <Link to="/login" className={`nav-item ${activePath === "/login" ? "active" : ""} ${animatingPath === "/login" ? "animating" : ""}`} onClick={() => handleNavClick("/login") }>
            <span className="label"><b>Registration</b></span>
          </Link>
          <Link to="/problem" className={`nav-item ${activePath === "/problem" ? "active" : ""} ${animatingPath === "/problem" ? "animating" : ""}`} onClick={() => handleNavClick("/problem") }>
            <span className="label"><b>Problem Statement</b></span>
          </Link>
          <Link to="/timeline" className={`nav-item ${activePath === "/timeline" ? "active" : ""} ${animatingPath === "/timeline" ? "animating" : ""}`} onClick={() => handleNavClick("/timeline") }>
            <span className="label"><b>Timeline</b></span>
          </Link>
          <Link to="/contact" className={`nav-item ${activePath === "/contact" ? "active" : ""} ${animatingPath === "/contact" ? "animating" : ""}`} onClick={() => handleNavClick("/contact") }>
            <span className="label"><b>Contact</b></span>
          </Link>
        </div>

        <button onClick={toggleMenu} className="menu-toggle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className={`hamburger-icon ${visibilityStatus ? "open" : ""}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <div className={`mobile-menu ${visibilityStatus ? "open" : ""}`}>
        <div className="mt-11 flex flex-col justify-center items-center space-y-4">
          <Link to="/" className={`flex items-center mobile-nav-item ${activePath === "/" ? "active" : ""} ${animatingPath === "/" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/"); }}>
            <FontAwesomeIcon icon={faHome} className="w-5 h-5 mr-2" />
            <b>Home</b>
          </Link>
          <Link to="/about" className={`flex items-center mobile-nav-item ${activePath === "/about" ? "active" : ""} ${animatingPath === "/about" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/about"); }}>
            <FontAwesomeIcon icon={faInfoCircle} className="w-5 h-5 mr-2" />
            <b>About</b>
          </Link>
          <Link to="/login" className={`flex items-center mobile-nav-item ${activePath === "/login" ? "active" : ""} ${animatingPath === "/login" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/login"); }}>
            <FontAwesomeIcon icon={faUserPlus} className="w-5 h-5 mr-2" />
            <b>Registration</b>
          </Link>
          <Link to="/problem" className={`flex items-center mobile-nav-item ${activePath === "/problem" ? "active" : ""} ${animatingPath === "/problem" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/problem"); }}>
            <FontAwesomeIcon icon={faQuestionCircle} className="w-5 h-5 mr-2" />
            <b>Problem Statement</b>
          </Link>
          <Link to="/timeline" className={`flex items-center mobile-nav-item ${activePath === "/timeline" ? "active" : ""} ${animatingPath === "/timeline" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/timeline"); }}>
            <FontAwesomeIcon icon={faClock} className="w-5 h-5 mr-2" />
            <b>Timeline</b>
          </Link>
          <Link to="/contact" className={`flex items-center mobile-nav-item ${activePath === "/contact" ? "active" : ""} ${animatingPath === "/contact" ? "animating" : ""}`} onClick={() => { closeMenu(); handleNavClick("/contact"); }}>
            <FontAwesomeIcon icon={faPhoneAlt} className="w-5 h-5 mr-2 fa-flip-horizontal"/>
            <b>Contact</b>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

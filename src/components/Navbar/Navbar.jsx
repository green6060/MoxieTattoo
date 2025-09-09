import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      // Calculate progress from 0 to 1 over 200px of scroll
      const progress = Math.min(scrollTop / 200, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="navbar"
      style={{
        background: `rgba(107, 91, 71, ${scrollProgress * 0.9})`,
        backdropFilter: `blur(${scrollProgress * 10}px)`,
        boxShadow:
          scrollProgress > 0
            ? `0 4px 20px rgba(0, 0, 0, ${
                scrollProgress * 0.5
              }), 0 0 0 1px rgba(107, 91, 71, ${
                scrollProgress * 0.3
              }), inset 0 1px 0 rgba(184, 160, 130, ${scrollProgress * 0.1})`
            : "none",
        border: `3px solid rgba(107, 91, 71, ${scrollProgress * 0.6})`,
      }}
    >
      <div
        className="navbar-container"
        style={{
          background: `rgba(0, 0, 0, ${0.1 - scrollProgress * 0.1})`,
          backdropFilter: `blur(${5 - scrollProgress * 5}px)`,
        }}
      >
        <div className="navbar-logo">
          <Link to="/">
            <h1 className="navbar-brand">MoxieTattoo</h1>
          </Link>
        </div>

        {/* Hamburger menu button for mobile */}
        <button
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${isMenuOpen ? "open" : ""}`}>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </span>
        </button>

        <ul className={`navbar-nav ${isMenuOpen ? "open" : ""}`}>
          <li>
            <a
              href="#booking"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById("booking");
                if (element) {
                  const navbarHeight =
                    document.querySelector(".navbar").offsetHeight;
                  const elementPosition = element.offsetTop - navbarHeight - 20;
                  window.scrollTo({
                    top: elementPosition,
                    behavior: "smooth",
                  });
                }
                setIsMenuOpen(false);
              }}
            >
              Book Appointment
            </a>
          </li>
          <li>
            <a
              href="#artist-portfolio"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById("artist-portfolio");
                if (element) {
                  const navbarHeight =
                    document.querySelector(".navbar").offsetHeight;
                  const elementPosition = element.offsetTop - navbarHeight - 20;
                  window.scrollTo({
                    top: elementPosition,
                    behavior: "smooth",
                  });
                }
                setIsMenuOpen(false);
              }}
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              href="#reviews"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById("reviews");
                if (element) {
                  const navbarHeight =
                    document.querySelector(".navbar").offsetHeight;
                  const elementPosition = element.offsetTop - navbarHeight - 20;
                  window.scrollTo({
                    top: elementPosition,
                    behavior: "smooth",
                  });
                }
                setIsMenuOpen(false);
              }}
            >
              Reviews
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Instagram
            </a>
          </li>
          <li>
            <Link
              to="/aftercare"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Aftercare
            </Link>
          </li>
          <li>
            <Link
              to="/directions"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Directions
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

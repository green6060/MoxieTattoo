import { useEffect, useRef } from "react";
import "./Hero.css";

function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    // Only add scroll listener if user prefers motion
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="parallax-image" ref={parallaxRef}></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="artist-name">Moxie</h1>
          <p className="artist-tagline">Where Art Meets Skin</p>
          <a href="#booking" className="cta-button">
            Book Your Session
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

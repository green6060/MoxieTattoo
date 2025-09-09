import { useEffect, useRef } from "react";
import "./ParallaxSection.css";

function ParallaxSection({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage = "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  className = "",
}) {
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

  // Debug: Log when component mounts
  useEffect(() => {
    console.log(
      "ParallaxSection mounted with backgroundImage:",
      backgroundImage
    );
  }, [backgroundImage]);

  return (
    <section className={`parallax-section ${className}`}>
      <div className="parallax-background">
        <div
          className="parallax-image"
          ref={parallaxRef}
          style={{ backgroundImage: `url(${backgroundImage})` }}
        ></div>
      </div>
      <div className="parallax-content">
        <div className="parallax-text">
          <h2 className="parallax-title">{title}</h2>
          <p className="parallax-subtitle">{subtitle}</p>
          {ctaText && (
            <a href={ctaLink || "#booking"} className="cta-button">
              {ctaText}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default ParallaxSection;

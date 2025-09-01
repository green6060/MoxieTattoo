import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="button-container">
          <h1 className="artist-name">MoxieTattoo</h1>
          <p className="artist-tagline">Professional Tattoo Artist</p>
          <a
            href="#booking"
            className="booking-button"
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
            }}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

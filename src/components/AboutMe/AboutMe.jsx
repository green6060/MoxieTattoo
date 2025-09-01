import "./AboutMe.css";

function AboutMe() {
  return (
    <section id="artist-portfolio" className="about-me">
      <div className="about-me-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-me-content">
          <div className="about-me-text">
            <p>
              Welcome to my tattoo studio! I'm a passionate and experienced
              tattoo artist dedicated to creating unique, high-quality artwork
              that tells your story.
            </p>
            <p>
              With years of experience in various styles including traditional,
              neo-traditional, black and grey, and custom designs, I work
              closely with each client to bring their vision to life.
            </p>
            <p>
              My studio maintains the highest standards of cleanliness and
              safety, ensuring a comfortable and professional experience for
              every client.
            </p>
          </div>
          <div className="about-me-stats">
            <div className="stat">
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>500+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;

import "./Portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio" id="artist-portfolio">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <h2 className="portfolio-title">Artist Portfolio</h2>
          <p className="portfolio-subtitle">
            Explore the artistry and craftsmanship behind each unique tattoo
          </p>
        </div>

        <div className="portfolio-grid">
          {/* Placeholder for portfolio items */}
          <div className="portfolio-item">
            <div className="portfolio-image-placeholder">
              <span>Portfolio Image 1</span>
            </div>
            <div className="portfolio-info">
              <h3>Custom Design</h3>
              <p>Traditional black and grey</p>
            </div>
          </div>

          <div className="portfolio-item">
            <div className="portfolio-image-placeholder">
              <span>Portfolio Image 2</span>
            </div>
            <div className="portfolio-info">
              <h3>Color Work</h3>
              <p>Vibrant realism</p>
            </div>
          </div>

          <div className="portfolio-item">
            <div className="portfolio-image-placeholder">
              <span>Portfolio Image 3</span>
            </div>
            <div className="portfolio-info">
              <h3>Geometric</h3>
              <p>Precision line work</p>
            </div>
          </div>

          <div className="portfolio-item">
            <div className="portfolio-image-placeholder">
              <span>Portfolio Image 4</span>
            </div>
            <div className="portfolio-info">
              <h3>Portrait</h3>
              <p>Detailed realism</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;

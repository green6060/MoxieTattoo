import "./Events.css";

function Events() {
  return (
    <section className="events">
      <div className="events-container">
        <h2 className="section-title">Events & Updates</h2>

        <div className="events-grid">
          <div className="event-card">
            <div className="event-date">
              <span className="month">DEC</span>
              <span className="day">15</span>
            </div>
            <div className="event-content">
              <h3>Holiday Flash Sale</h3>
              <p>
                Special holiday-themed flash designs available at discounted
                rates. Limited time offer!
              </p>
              <span className="event-time">10:00 AM - 6:00 PM</span>
            </div>
          </div>

          <div className="event-card">
            <div className="event-date">
              <span className="month">JAN</span>
              <span className="day">20</span>
            </div>
            <div className="event-content">
              <h3>New Year, New Ink</h3>
              <p>
                Start the new year with fresh ink! 20% off all custom designs
                for the month of January.
              </p>
              <span className="event-time">All Month</span>
            </div>
          </div>

          <div className="event-card">
            <div className="event-date">
              <span className="month">FEB</span>
              <span className="day">14</span>
            </div>
            <div className="event-content">
              <h3>Valentine's Special</h3>
              <p>
                Couples tattoos and love-themed designs. Perfect for celebrating
                with your special someone.
              </p>
              <span className="event-time">10:00 AM - 8:00 PM</span>
            </div>
          </div>
        </div>

        <div className="updates-section">
          <h3>Studio Updates</h3>
          <div className="updates-list">
            <div className="update-item">
              <span className="update-date">Dec 1, 2024</span>
              <p>
                New sterilization equipment installed for enhanced safety
                standards.
              </p>
            </div>
            <div className="update-item">
              <span className="update-date">Nov 15, 2024</span>
              <p>
                Expanded portfolio with new traditional and neo-traditional
                designs.
              </p>
            </div>
            <div className="update-item">
              <span className="update-date">Nov 1, 2024</span>
              <p>
                Studio renovation complete! New comfortable waiting area and
                private rooms.
              </p>
            </div>
          </div>
        </div>

        <div className="social-updates">
          <h3>Follow Us for More Updates</h3>
          <p>Stay connected for the latest designs, events, and studio news!</p>
          <div className="social-links">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Events;

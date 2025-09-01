import "./Directions.css";

function Directions() {
  return (
    <div className="directions-page">
      <div className="directions-container">
        <h1 className="page-title">Studio Location & Directions</h1>

        <div className="directions-content">
          <div className="location-info">
            <h2>Studio Address</h2>
            <div className="address">
              <p>123 Tattoo Street</p>
              <p>City, State 12345</p>
              <p>United States</p>
            </div>

            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>
                <strong>Phone:</strong> (555) 123-4567
              </p>
              <p>
                <strong>Email:</strong> info@moxietattoo.com
              </p>
              <p>
                <strong>Instagram:</strong> @moxietattoo
              </p>
            </div>
          </div>

          <div className="hours-section">
            <h2>Studio Hours</h2>
            <div className="hours">
              <div className="day">
                <span>Monday</span>
                <span>Closed</span>
              </div>
              <div className="day">
                <span>Tuesday</span>
                <span>10:00 AM - 7:00 PM</span>
              </div>
              <div className="day">
                <span>Wednesday</span>
                <span>10:00 AM - 7:00 PM</span>
              </div>
              <div className="day">
                <span>Thursday</span>
                <span>10:00 AM - 7:00 PM</span>
              </div>
              <div className="day">
                <span>Friday</span>
                <span>10:00 AM - 8:00 PM</span>
              </div>
              <div className="day">
                <span>Saturday</span>
                <span>10:00 AM - 6:00 PM</span>
              </div>
              <div className="day">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          <div className="directions-section">
            <h2>Getting Here</h2>
            <div className="transportation">
              <div className="transport-option">
                <h3>By Car</h3>
                <p>
                  Free parking available in the studio lot. We're located on the
                  main street, easily accessible from the highway.
                </p>
              </div>

              <div className="transport-option">
                <h3>By Public Transit</h3>
                <p>
                  Bus routes 15, 23, and 45 stop within walking distance. The
                  nearest train station is 3 blocks away.
                </p>
              </div>

              <div className="transport-option">
                <h3>By Foot</h3>
                <p>
                  We're located in the heart of downtown, easily accessible by
                  foot from most areas of the city.
                </p>
              </div>
            </div>
          </div>

          <div className="map-placeholder">
            <h2>Map</h2>
            <div className="map-container">
              <p>Interactive map will be embedded here</p>
              <p>Google Maps integration coming soon</p>
            </div>
          </div>

          <div className="booking-note">
            <h3>Appointment Booking</h3>
            <p>
              <strong>Important:</strong> We recommend booking appointments in
              advance, especially for larger pieces. Walk-ins are welcome for
              small tattoos when available, but appointments are preferred.
            </p>
            <p>
              Contact us via phone, email, or Instagram to schedule your
              consultation and appointment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Directions;

import "./Aftercare.css";

function Aftercare() {
  return (
    <div className="aftercare-page">
      <div className="aftercare-container">
        <h1 className="page-title">Tattoo Aftercare</h1>

        <div className="aftercare-content">
          <div className="aftercare-section">
            <h2>Immediate Care (First 24 Hours)</h2>
            <ul>
              <li>Keep the bandage on for 2-4 hours</li>
              <li>Wash your hands thoroughly before touching your tattoo</li>
              <li>
                Gently wash the tattoo with lukewarm water and mild,
                fragrance-free soap
              </li>
              <li>Pat dry with a clean paper towel (no cloth towels)</li>
              <li>Apply a thin layer of recommended ointment</li>
            </ul>
          </div>

          <div className="aftercare-section">
            <h2>First Week</h2>
            <ul>
              <li>Wash your tattoo 2-3 times daily</li>
              <li>Apply ointment 2-3 times daily (thin layer only)</li>
              <li>Avoid swimming, hot tubs, and excessive sweating</li>
              <li>Keep your tattoo out of direct sunlight</li>
              <li>Wear loose, clean clothing over the tattoo</li>
            </ul>
          </div>

          <div className="aftercare-section">
            <h2>Second Week & Beyond</h2>
            <ul>
              <li>Switch to fragrance-free lotion when peeling begins</li>
              <li>Continue to avoid sun exposure</li>
              <li>Don't pick or scratch at scabs</li>
              <li>Keep the area clean and moisturized</li>
              <li>Avoid tight clothing that may irritate the tattoo</li>
            </ul>
          </div>

          <div className="aftercare-section">
            <h2>What to Avoid</h2>
            <ul>
              <li>Swimming pools, hot tubs, and natural bodies of water</li>
              <li>Direct sunlight and tanning beds</li>
              <li>Scratching, picking, or peeling the tattoo</li>
              <li>Wearing tight or dirty clothing over the tattoo</li>
              <li>Applying petroleum-based products</li>
            </ul>
          </div>

          <div className="aftercare-section">
            <h2>When to Contact Your Artist</h2>
            <ul>
              <li>Excessive redness, swelling, or pain</li>
              <li>Unusual discharge or foul odor</li>
              <li>Fever or flu-like symptoms</li>
              <li>Any concerns about the healing process</li>
            </ul>
          </div>

          <div className="aftercare-note">
            <p>
              <strong>Important:</strong> This is general aftercare advice.
              Always follow the specific instructions provided by your tattoo
              artist, as they may have different recommendations based on your
              specific tattoo and skin type.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aftercare;

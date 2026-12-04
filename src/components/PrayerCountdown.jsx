import React from "react";
import "./PrayerCountdown.css";
import { Clock } from "iconoir-react";

function PrayerCountdown() {
  return (
    <>
      <div className="prayer-countdown-card">
        <div className="prayer-countdown-container">
          <div className="mosquee-icon">
            <img
              src="/Images/Mosquée bleue minimaliste sous croissant crescent.png"
              alt=""
            />
          </div>
          <div className="next-prayer">
            <p>Prochaine prière :</p>
            <h3>Test</h3>
          </div>
          <div className="countdown">
            <Clock />
            <p>00:00:00</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrayerCountdown;

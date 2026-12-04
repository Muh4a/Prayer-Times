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
              src="../../public/Images/Mosquée bleue minimaliste sous croissant crescent.png"
              alt=""
            />
          </div>
          <div className="next-prayer">
            <p>Prochaine prière :</p>
            <h3>Asr</h3>
          </div>
          <div className="countdown">
            <Clock />
            <p>04:32:17</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrayerCountdown;

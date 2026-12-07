import React, { useState, useEffect } from "react";
import "./PrayerCountdown.css";
import { Clock } from "iconoir-react";

function PrayerCountdown({ horaires }) {
  const nomsPrieres = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const [compteur, setCompteur] = useState("00:00:00");

  useEffect(() => {
    const intervalle = setInterval(() => {
      const heureActuelle = new Date();
      const h = heureActuelle.getHours();
      const m = heureActuelle.getMinutes();
      const s = heureActuelle.getSeconds();
      const heureActuelleFormatee =
        String(h).padStart(2, "0") +
        ":" +
        String(m).padStart(2, "0") +
        ":" +
        String(s).padStart(2, "0");
      console.log(heureActuelleFormatee);
    }, 1000);

    return () => {
      clearInterval(intervalle);
    };
  }, []);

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
            <p>{compteur}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrayerCountdown;

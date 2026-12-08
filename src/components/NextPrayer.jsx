import React, { useState, useEffect } from "react";
import "./NextPrayer.css";
import { Clock } from "iconoir-react";

function NextPrayer({ horaires }) {
  const nomsPrieres = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const [heureActuelle, setHeureActuelle] = useState("");

  useEffect(() => {
    const intervalle = setInterval(() => {
      const heure = new Date();
      const h = heure.getHours();
      const m = heure.getMinutes();
      const s = heure.getSeconds();
      const heureActuelleFormatee =
        String(h).padStart(2, "0") +
        ":" +
        String(m).padStart(2, "0") +
        ":" +
        String(s).padStart(2, "0");
      setHeureActuelle(heureActuelleFormatee);
    }, 1000);

    return () => {
      clearInterval(intervalle);
    };
  }, []);

  return (
    <>
      <div className="next-prayer-card">
        <div className="next-prayer-container">
          {/* <div className="mosquee-icon">
            <img
              src="/Images/Mosquée bleue minimaliste sous croissant crescent.png"
              alt=""
            />
          </div> */}
          <div className="next-prayer">
            <p>Prochaine prière :</p>
            <h3>Test</h3>
          </div>
          <div className="live-time">
            <Clock />
            <p>{heureActuelle}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default NextPrayer;

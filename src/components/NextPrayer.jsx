import React, { useState, useEffect } from "react";
import "./NextPrayer.css";
import { Clock } from "iconoir-react";
import PrayerCard from "./PrayerCard";

function NextPrayer({ horaires, setProchainePriere }) {
  let heure = new Date();
  let h = heure.getHours();
  let m = heure.getMinutes();
  let s = heure.getSeconds();
  let heureActuelleFormatee =
    String(h).padStart(2, "0") +
    ":" +
    String(m).padStart(2, "0") +
    ":" +
    String(s).padStart(2, "0");
  const [heureActuelle, setHeureActuelle] = useState(heureActuelleFormatee);
  const [minutesActuelle, setMinutesActuelle] = useState(h * 60 + m);
  const nomsPrieres = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  let heuresPrieres = [];

  useEffect(() => {
    const intervalle = setInterval(() => {
      heure = new Date();
      h = heure.getHours();
      m = heure.getMinutes();
      s = heure.getSeconds();
      setMinutesActuelle(h * 60 + m);
      heureActuelleFormatee =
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

  if (horaires !== null) {
    heuresPrieres = nomsPrieres.map((nomPreires) => ({
      nom: nomPreires,
      heure: horaires[nomPreires] + ":00",
    }));
  }

  let prochainePriere = heuresPrieres.find((obj) => {
    const [heures, minutes] = obj.heure.split(":").map(Number);
    const minutesPriere = heures * 60 + minutes;
    return minutesPriere > minutesActuelle;
  });

  if (horaires === null) {
    prochainePriere = "Chargement...";
  } else if (prochainePriere === undefined) {
    prochainePriere = nomsPrieres[0];
  } else {
    prochainePriere = prochainePriere.nom;
  }
  useEffect(() => {
    setProchainePriere(prochainePriere);
  }, [prochainePriere, setProchainePriere]);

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
            <h3>{prochainePriere}</h3>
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

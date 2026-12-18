import React, { useState, useEffect } from "react";
import "./NextPrayer.css";
import { Clock } from "iconoir-react";
import PrayerCard from "./PrayerCard";

function NextPrayer({ horaires, setProchainePriere, timezone, langue }) {
  const [heureActuelle, setHeureActuelle] = useState(new Date());

  const nomsPrieres = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const nomsPrieresAr = {
    Fajr: "الفجر",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
  };
  useEffect(() => {
    const intervalle = setInterval(() => {
      setHeureActuelle(new Date());
    }, 1000);

    return () => clearInterval(intervalle);
  }, []);

  const fuseauHoraire = timezone || "Africa/Algiers";

  const heureActuelleFormatee = new Intl.DateTimeFormat("fr-FR", {
    timeZone: fuseauHoraire,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(heureActuelle);

  const heureLocale = new Intl.DateTimeFormat("fr-FR", {
    timeZone: fuseauHoraire,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(heureActuelle);

  const [h, m] = heureLocale.split(":").map(Number);

  const minutesActuelle = h * 60 + m;

  let heuresPrieres = [];

  if (horaires !== null) {
    heuresPrieres = nomsPrieres.map((nomPriere) => ({
      nom: nomPriere,
      heure: horaires[nomPriere] + ":00",
    }));
  }

  let prochainePriere = heuresPrieres.find((obj) => {
    const [heures, minutes] = obj.heure.split(":").map(Number);

    const minutesPriere = heures * 60 + minutes;

    return minutesPriere > minutesActuelle;
  });

  if (horaires === null) {
    prochainePriere = langue === "ar" ? "جارٍ التحميل..." : "Chargement...";
  } else if (prochainePriere === undefined) {
    prochainePriere = nomsPrieres[0];
  } else {
    prochainePriere = prochainePriere.nom;
  }

  // Transmettre la prochaine prière à App
  useEffect(() => {
    setProchainePriere(prochainePriere);
  }, [prochainePriere, setProchainePriere]);

  return (
    <div className="next-prayer-card">
      <div className="next-prayer-container">
        {/* <div className="mosquee-icon">
          <img
            src="/Images/Mosquée bleue minimaliste sous croissant crescent.png"
            alt=""
          />
        </div> */}

        <div className={`next-prayer ${langue === "ar" ? "arabic" : ""}`}>
          <p>{langue === "ar" ? "الصلاة القادمة :" : "Prochaine prière :"}</p>

          <h3>
            {langue === "ar"
              ? nomsPrieresAr[prochainePriere] || prochainePriere
              : prochainePriere}
          </h3>
        </div>

        <div className="live-time">
          <Clock />
          <p>{heureActuelleFormatee}</p>
        </div>
      </div>
    </div>
  );
}

export default NextPrayer;

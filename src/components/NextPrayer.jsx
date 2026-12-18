import React, { useState, useEffect } from "react";
import "./NextPrayer.css";
import { Timer } from "iconoir-react";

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

  // Actualiser l'heure chaque seconde
  useEffect(() => {
    const intervalle = setInterval(() => {
      setHeureActuelle(new Date());
    }, 1000);

    return () => clearInterval(intervalle);
  }, []);

  const fuseauHoraire = timezone || "Africa/Algiers";

  const heureLocale = new Intl.DateTimeFormat("fr-FR", {
    timeZone: fuseauHoraire,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(heureActuelle);

  const [h, m, s] = heureLocale.split(":").map(Number);
  const secondesActuelles = h * 3600 + m * 60 + s;

  let heuresPrieres = [];

  if (horaires !== null) {
    heuresPrieres = nomsPrieres.map((nomPriere) => ({
      nom: nomPriere,
      heure: horaires[nomPriere] + ":00",
    }));
  }

  let prochainePriere = heuresPrieres.find((obj) => {
    const [heures, minutes] = obj.heure.split(":").map(Number);
    const secondesPriere = heures * 3600 + minutes * 60;

    return secondesPriere > secondesActuelles;
  });

  if (horaires === null) {
    prochainePriere = langue === "ar" ? "جارٍ التحميل..." : "Chargement...";
  } else if (prochainePriere === undefined) {
    prochainePriere = nomsPrieres[0];
  } else {
    prochainePriere = prochainePriere.nom;
  }

  useEffect(() => {
    setProchainePriere(prochainePriere);
  }, [prochainePriere, setProchainePriere]);

  let tempsRestant = "";

  if (horaires !== null) {
    const heureProchaine = horaires[prochainePriere];

    if (heureProchaine) {
      const [heures, minutes] = heureProchaine.split(":").map(Number);

      let secondesPriere = heures * 3600 + minutes * 60;
      let difference = secondesPriere - secondesActuelles;

      if (difference <= 0) {
        difference += 24 * 3600;
      }

      const hRestantes = Math.floor(difference / 3600);
      const mRestantes = Math.floor((difference % 3600) / 60);
      const sRestantes = difference % 60;

      tempsRestant = `${String(hRestantes).padStart(2, "0")}:${String(mRestantes).padStart(2, "0")}:${String(sRestantes).padStart(2, "0")}`;
    }
  }

  return (
    <div className="next-prayer-card">
      <div className="next-prayer-container">
        <div className={`next-prayer ${langue === "ar" ? "arabic" : ""}`}>
          <p>{langue === "ar" ? "الصلاة القادمة :" : "Prochaine prière :"}</p>

          <h3>
            {langue === "ar"
              ? nomsPrieresAr[prochainePriere] || prochainePriere
              : prochainePriere}
          </h3>
        </div>

        <div className="next-prayer-timer">
          <Timer />
          <p>{tempsRestant || "--:--:--"}</p>
        </div>
      </div>
    </div>
  );
}

export default NextPrayer;

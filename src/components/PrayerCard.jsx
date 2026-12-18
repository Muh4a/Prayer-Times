import React from "react";
import "./PrayerCard.css";

function PrayerCard({ icon, nom, nomAr, heure, prochainePriere, langue }) {
  const nomAffiche = langue === "ar" ? nomAr : nom;

  return (
    <div className={`prayer-card ${nom === prochainePriere ? "active" : ""}`}>
      <div className="prayer-card-container">
        <img src={icon} alt={`Icône ${nomAffiche}`} />
        <p className={`card-title ${langue === "ar" ? "arabic" : ""}`}>
          {nomAffiche}
        </p>
        <p className="card-text">{heure}</p>
      </div>
    </div>
  );
}

export default PrayerCard;
import React from "react";
import "./PrayerCard.css";


function PrayerCard({ icon, nom, heure }) {
  return (
    <>
      <div className="prayer-card">
        <div className="prayer-card-container">
          <img src={icon} alt={`Icône ${nom}`} />
          <p className="card-title">{nom}</p>
          <p className="card-text">{heure}</p>
        </div>
      </div>
    </>
  );
}

export default PrayerCard;

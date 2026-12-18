import React from "react";
import PrayerCard from "./PrayerCard";
import PrayerCardData from "../assets/Data/PrayerCardData";
import "./PrayersList.css";

function PrayersList({ horaires, prochainePriere, langue }) {
  const cartes = PrayerCardData.map((elt) => ({
    ...elt,
    heure: horaires
      ? horaires[elt.nom === "Chourouk" ? "Sunrise" : elt.nom]
      : "--:--",
  }));

  return (
    <div className="prayers-list">
      {cartes.map((elt) => (
        <PrayerCard
          key={elt.id}
          {...elt}
          prochainePriere={prochainePriere}
          langue={langue}
        />
      ))}
    </div>
  );
}

export default PrayersList;
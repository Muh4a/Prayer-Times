import React from "react";
import PrayerCard from "./PrayerCard";
import PrayerCardData from "../assets/Data/PrayerCardData";
import "./PrayersList.css";

function PrayersList({ horaires }) {
  const cartes = PrayerCardData.map((elt) => ({
    ...elt,
    heure: horaires
      ? horaires[elt.nom === "Chourouk" ? "Sunrise" : elt.nom]
      : "--:--",
  }));

  return (
    <div className="prayers-list">
      {cartes.map((elt) => (
        <PrayerCard key={elt.id} {...elt} />
      ))}
    </div>
  );
}

export default PrayersList;

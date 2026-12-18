import React from "react";
import "./Navbar.css";
import { MapPin, Calendar } from "iconoir-react";
import LocationSelector from "./LocationSelector";

function Navbar({
  dateHijri,
  dateGreg,
  localisation,
  onLocationChange,
  langue,
  setLangue,
}) {
  const dateHijriFormatee = dateHijri
    ? `${dateHijri.day} ${langue === "ar" ? dateHijri.month.ar : dateHijri.month.en} ${dateHijri.year}`
    : langue === "ar"
      ? "جارٍ التحميل..."
      : "Chargement...";

  const moisGregoriensAr = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  const dateGregFormatee = dateGreg
  ? langue === "ar"
    ? `${dateGreg.day} ${moisGregoriensAr[Number(dateGreg.month.number) - 1]} ${dateGreg.year}`
    : `${dateGreg.day} ${dateGreg.month.en} ${dateGreg.year}`
  : langue === "ar"
    ? "جارٍ التحميل..."
    : "Chargement...";

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="location">
          <div className="location-icon">
            <MapPin />
          </div>

          <div className="location-text">
            <p className="location-position-text">
              {langue === "ar" ? "الموقع" : "Position"}
            </p>

            <p className="location-position">
              {localisation.city}
              {localisation.country && `, ${localisation.country}`}
            </p>
          </div>

          <LocationSelector
            onLocationChange={onLocationChange}
            langue={langue}
          />
        </div>

        <div className="date">
          <p className={`date-line ${langue === "ar" ? "arabic" : ""}`}>
            <Calendar />
            {langue === "ar" ? "التاريخ الهجري :" : "Date hégirienne :"}{" "}
            {dateHijriFormatee}
          </p>

          <p className={`date-line ${langue === "ar" ? "arabic" : ""}`}>
            <Calendar />
            {langue === "ar" ? "التاريخ الميلادي :" : "Date grégorienne :"}{" "}
            {dateGregFormatee}
          </p>
        </div>

        <div className="langue">
          <button
            className={`langue-btn ${langue === "fr" ? "active" : ""}`}
            onClick={() => setLangue("fr")}
          >
            FR
          </button>

          <button
            className={`langue-btn ${langue === "ar" ? "active" : ""}`}
            onClick={() => setLangue("ar")}
          >
            ع
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

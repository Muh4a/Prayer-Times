import React from "react";
import "./Navbar.css";
import { MapPin } from "iconoir-react";
import { Calendar } from "iconoir-react";

function Navbar({ dateHijri }) {
  const dateFormatee = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const dateMajuscule =
    dateFormatee.charAt(0).toUpperCase() + dateFormatee.slice(1);

  const dateHijriFormatee = dateHijri
    ? dateHijri.day + " " + dateHijri.month.en + " " + dateHijri.year
    : "Chargement...";
  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="location">
            <div className="location-icon">
              <MapPin />
            </div>

            <div className="location-text">
              <p className="location-position-text">Position</p>
              <p className="location-position">Souidania, Alger</p>
            </div>
          </div>

          <div className="date">
            <p className="date-line">
              <Calendar /> Date hégirienne : {dateHijriFormatee}
            </p>
            <p className="date-line">
              <Calendar /> Date grégorienne : {dateMajuscule}
            </p>
          </div>

          <div className="langue">
            <button className="langue-btn active">FR</button>
            <button className="langue-btn">ع</button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

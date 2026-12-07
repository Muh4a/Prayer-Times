import React from "react";
import "./Navbar.css";
import { MapPin } from "iconoir-react";
import { Calendar } from "iconoir-react";

function Navbar({ dateHijri, dateGreg }) {
  const dateHijriFormatee = dateHijri
    ? dateHijri.day + " " + dateHijri.month.en + " " + dateHijri.year
    : "Chargement...";

  const dateGregFormatee = dateGreg
    ? dateGreg.day + " " + dateGreg.month.en + " " + dateGreg.year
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
              <Calendar /> Date grégorienne : {dateGregFormatee}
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

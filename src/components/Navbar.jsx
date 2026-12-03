import React from "react";
import "./Navbar.css";
import { MapPin } from "iconoir-react";
import { Settings } from "iconoir-react";

function Navbar() {
  const dateFormatee = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const dateMajuscule =
    dateFormatee.charAt(0).toUpperCase() + dateFormatee.slice(1);
  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="location">
            <div className="location-icon">
              <MapPin />
            </div>

            <div className="location-text">
              <p>Position</p>
              <p>Souidania, Alger</p>
            </div>
          </div>

          <div className="date">
            <p>Date hégirienne : 22 Joumada ath-thania 1448</p>
            <p>Date grégorienne : {dateMajuscule}</p>
          </div>

          <div className="langue">
            <Settings />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

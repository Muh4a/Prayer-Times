import React from "react";
import PrayerCard from "./PrayerCard";
import prayerData from "../assets/Data/PrayerCardData";
import { Container, Col, Row } from "react-bootstrap";
import "./PrayersList.css";

function PrayersList() {
  return (
    <div className="prayers-list">
      {prayerData.map((elt) => (
        <PrayerCard key={elt.nom} {...elt} />
      ))}
    </div>
  );
}

export default PrayersList;

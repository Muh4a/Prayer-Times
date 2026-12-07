import React from "react";
import PrayersList from "./PrayersList";

function PrayerTimes({ horaires }) {
  return <PrayersList horaires={horaires} />;
}

export default PrayerTimes;
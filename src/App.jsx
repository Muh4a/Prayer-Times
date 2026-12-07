import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PrayerCountdown from "./components/PrayerCountdown";
import PrayerTimes from "./components/PrayerTimes";

function App() {
  const [horaires, setHoraires] = useState(null);
  const [dateHijri, setDateHijri] = useState(null);

  const url =
    "https://api.aladhan.com/v1/timingsByCity/07-12-2026?city=Souidania&country=Algeria&method=19";

  useEffect(() => {
    async function recupererDonnees() {
      try {
        const reponse = await fetch(url);

        if (!reponse.ok) {
          throw new Error("Impossible de récupérer les données");
        }

        const donnees = await reponse.json();

        setHoraires(donnees.data.timings);
        setDateHijri(donnees.data.date.hijri);
      } catch (erreur) {
        console.error("Une erreur est survenue :", erreur);
      }
    }

    recupererDonnees();
  }, []);

  return (
    <>
      <Navbar dateHijri={dateHijri} />
      <PrayerCountdown />
      <PrayerTimes horaires={horaires} />
    </>
  );
}

export default App;

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PrayerCountdown from "./components/PrayerCountdown";
import PrayerTimes from "./components/PrayerTimes";

function App() {
  const [horaires, setHoraires] = useState(null);
  const [dateHijri, setDateHijri] = useState(null);
  const [dateGreg, setDateGreg] = useState(null);

  const dateURL = new Date()
    .toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    .replaceAll("/", "-");

  const url = `https://api.aladhan.com/v1/timingsByCity/${dateURL}?city=Souidania&country=Algeria&method=19`;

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
        setDateGreg(donnees.data.date.gregorian);
      } catch (erreur) {
        console.error("Une erreur est survenue :", erreur);
      }
    }

    recupererDonnees();
  }, []);

  return (
    <>
      <Navbar dateHijri={dateHijri} dateGreg={dateGreg}/>
      <PrayerCountdown horaires={horaires} />
      <PrayerTimes horaires={horaires} />
    </>
  );
}

export default App;

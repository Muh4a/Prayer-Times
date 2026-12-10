import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PrayerTimes from "./components/PrayerTimes";
import NextPrayer from "./components/NextPrayer";
import ErreurAPI from "./components/ErreurAPI";

function App() {
  const [horaires, setHoraires] = useState(null);
  const [dateHijri, setDateHijri] = useState(null);
  const [dateGreg, setDateGreg] = useState(null);
  const [erreur, setErreur] = useState(false);

  const dateURL = new Date()
    .toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    .replaceAll("/", "-");

  const url = `https://api.aladhan.com/v1/timingsByCity/${dateURL}?city=Souidania&country=Algeria&method=19`;

  async function recupererDonnees() {
    try {
      const reponse = await fetch(url);

      if (!reponse.ok) {
        throw new Error("Erreur serveur: " + reponse.status);
      }

      const donnees = await reponse.json();

      setHoraires(donnees.data.timings);
      setDateHijri(donnees.data.date.hijri);
      setDateGreg(donnees.data.date.gregorian);
    } catch (erreur) {
      console.error("Une erreur est survenue :", erreur);
      setErreur(true);
    }
  }

  useEffect(() => {
    recupererDonnees();
  }, []);

  return (
    <>
      <Navbar dateHijri={dateHijri} dateGreg={dateGreg} />

      {erreur ? (
        <ErreurAPI onRetry={recupererDonnees} />
      ) : (
        <>
          <NextPrayer horaires={horaires} />
          <PrayerTimes horaires={horaires} />
        </>
      )}
    </>
  );
}

export default App;

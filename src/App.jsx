import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NextPrayer from "./components/NextPrayer";
import ErreurAPI from "./components/ErreurAPI";
import PrayersList from "./components/PrayersList";

function App() {
  const [horaires, setHoraires] = useState(null);
  const [dateHijri, setDateHijri] = useState(null);
  const [dateGreg, setDateGreg] = useState(null);
  const [erreur, setErreur] = useState(false);
  const [prochainePriere, setProchainePriere] = useState("");
  const [langue, setLangue] = useState("fr");
  useEffect(() => {
    document.documentElement.lang = langue;
  }, [langue]);

  const [localisation, setLocalisation] = useState({
    latitude: 36.6745,
    longitude: 2.9219,
    city: "Souidania",
    country: "Algérie",
    timezone: "Africa/Algiers",
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      console.log("Géolocalisation non prise en charge.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const reponse = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=fr`,
          );

          if (!reponse.ok) {
            throw new Error("Erreur de géocodage");
          }

          const donnees = await reponse.json();

          setLocalisation({
            latitude,
            longitude,
            city: donnees.city || donnees.locality || "Ma position",
            country: donnees.countryName || donnees.countryName || "",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          });
        } catch (erreur) {
          console.error("Erreur de géocodage :", erreur);

          setLocalisation((ancienne) => ({
            ...ancienne,
            latitude,
            longitude,
          }));
        }
      },

      (erreur) => {
        console.log("Géolocalisation indisponible :", erreur.message);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  }, []);

  async function recupererDonnees() {
    try {
      setErreur(false);

      const dateLocale = new Date().toLocaleDateString("en-GB", {
        timeZone: localisation.timezone || "Africa/Algiers",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      const dateURL = dateLocale.replaceAll("/", "-");

      const url = `https://api.aladhan.com/v1/timings/${dateURL}?latitude=${localisation.latitude}&longitude=${localisation.longitude}&method=19`;

      const reponse = await fetch(url);

      if (!reponse.ok) {
        throw new Error("Erreur serveur : " + reponse.status);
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
  }, [localisation]);

  return (
    <main className="app-layout">
      <Navbar
        dateHijri={dateHijri}
        dateGreg={dateGreg}
        localisation={localisation}
        onLocationChange={setLocalisation}
        langue={langue}
        setLangue={setLangue}
        timezone={localisation.timezone}
      />

      {erreur ? (
        <ErreurAPI onRetry={recupererDonnees} langue={langue} />
      ) : (
        <>
          <NextPrayer
            horaires={horaires}
            setProchainePriere={setProchainePriere}
            timezone={localisation.timezone}
            langue={langue}
          />

          <PrayersList
            horaires={horaires}
            prochainePriere={prochainePriere}
            langue={langue}
          />
        </>
      )}
    </main>
  );
}

export default App;

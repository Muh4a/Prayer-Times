import React, { useState, useEffect, useRef } from "react";
import { NavArrowDown, MapPin, Search, Position } from "iconoir-react";
import "./LocationSelector.css";

function LocationSelector({ onLocationChange, langue }) {
  const [ouvert, setOuvert] = useState(false);
  const [recherche, setRecherche] = useState("");
  const [resultats, setResultats] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  const menuRef = useRef(null);

  const textes = {
    fr: {
      position: "Utiliser ma position actuelle",
      recherche: "Rechercher une ville...",
      chargement: "Recherche en cours...",
      erreurRecherche: "Impossible de rechercher cette ville.",
      geolocalisationIndisponible: "La géolocalisation n'est pas disponible.",
      autorisation: "Vous devez autoriser la géolocalisation.",
      erreurPosition: "Impossible de récupérer votre position.",
      aucuneVille: "Aucune ville trouvée.",
      maPosition: "Ma position actuelle",
    },
    ar: {
      position: "استخدام موقعي الحالي",
      recherche: "ابحث عن مدينة...",
      chargement: "جارٍ البحث...",
      erreurRecherche: "تعذر البحث عن هذه المدينة.",
      geolocalisationIndisponible: "تحديد الموقع الجغرافي غير متاح.",
      autorisation: "يجب السماح بالوصول إلى موقعك.",
      erreurPosition: "تعذر تحديد موقعك.",
      aucuneVille: "لم يتم العثور على أي مدينة.",
      maPosition: "موقعي الحالي",
    },
  };

  const t = textes[langue] || textes.fr;

  useEffect(() => {
    function fermerMenu(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOuvert(false);
      }
    }

    document.addEventListener("mousedown", fermerMenu);

    return () => {
      document.removeEventListener("mousedown", fermerMenu);
    };
  }, []);

  useEffect(() => {
    if (recherche.trim().length < 2) {
      setResultats([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setChargement(true);
        setErreur("");

        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(recherche)}&count=6&language=${langue === "ar" ? "ar" : "fr"}&format=json`;

        const reponse = await fetch(url);
        const donnees = await reponse.json();

        setResultats(donnees.results || []);
      } catch (error) {
        setErreur(t.erreurRecherche);
      } finally {
        setChargement(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [recherche, langue]);

  function selectionnerVille(ville) {
    onLocationChange({
      latitude: ville.latitude,
      longitude: ville.longitude,
      city: ville.name,
      country: ville.country,
      timezone: ville.timezone,
    });

    setRecherche("");
    setResultats([]);
    setOuvert(false);
  }

  function localiserAutomatiquement() {
    if (!navigator.geolocation) {
      setErreur(t.geolocalisationIndisponible);
      return;
    }

    setChargement(true);
    setErreur("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationChange({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          city: t.maPosition,
          country: "",
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        });

        setChargement(false);
        setOuvert(false);
      },
      (error) => {
        setChargement(false);

        if (error.code === error.PERMISSION_DENIED) {
          setErreur(t.autorisation);
        } else {
          setErreur(t.erreurPosition);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  }

  return (
    <div className="location-selector" ref={menuRef}>
      <button
        className="location-trigger"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
      >
        <NavArrowDown />
      </button>

      {ouvert && (
        <div className="location-dropdown">
          <button
            className="location-current"
            onClick={localiserAutomatiquement}
          >
            <Position />
            <span className={langue === "ar" ? "arabic" : ""}>
              {t.position}
            </span>
          </button>

          <div className="location-search">
            <Search />

            <input
              type="text"
              placeholder={t.recherche}
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              dir={langue === "ar" ? "rtl" : "ltr"}
              className={langue === "ar" ? "arabic" : ""}
            />
          </div>

          {chargement && (
            <p
              className={`location-message ${langue === "ar" ? "arabic" : ""}`}
            >
              {t.chargement}
            </p>
          )}

          {erreur && (
            <p className={`location-error ${langue === "ar" ? "arabic" : ""}`}>
              {erreur}
            </p>
          )}

          {!chargement &&
            resultats.map((ville) => (
              <button
                key={`${ville.id}-${ville.latitude}`}
                className="location-result"
                onClick={() => selectionnerVille(ville)}
              >
                <MapPin />

                <span>
                  <strong>{ville.name}</strong>
                  <small>
                    {ville.admin1 ? `${ville.admin1}, ` : ""}
                    {ville.country}
                  </small>
                </span>
              </button>
            ))}

          {!chargement &&
            recherche.length >= 2 &&
            resultats.length === 0 &&
            !erreur && (
              <p
                className={`location-message ${langue === "ar" ? "arabic" : ""}`}
              >
                {t.aucuneVille}
              </p>
            )}
        </div>
      )}
    </div>
  );
}

export default LocationSelector;

import React from "react";
import "./ErreurAPI.css";
import { WifiOff, Refresh } from "iconoir-react";

function ErreurAPI({ onRetry }) {
  return (
    <div className="erreur-api">
      <div className="erreur-api-card">
        <div className="erreur-api-icon">
          <WifiOff width={42} height={42} />
        </div>

        <span className="erreur-api-code">SERVICE INDISPONIBLE</span>

        <h2>Oups ! Une petite interruption...</h2>

        <p>
          Impossible de récupérer les horaires de prières pour le moment. Le
          service est temporairement indisponible.
        </p>

        <p className="erreur-api-info">
          Vérifiez votre connexion Internet ou réessayez dans quelques instants.
        </p>

        <button onClick={onRetry}>
          <Refresh width={18} height={18} />
          Réessayer
        </button>
      </div>
    </div>
  );
}

export default ErreurAPI;

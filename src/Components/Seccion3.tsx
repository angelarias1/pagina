import React from "react";
import "../Styles/Seccion3.css";

// ✅ VIDEO de fondo (importado)
import bgVideo from "../assets/img/Cenacolo-puerto-cancun.mp4"; // cámbialo a tu ruta real

// ✅ Imagen con los 3 textos (UNA sola imagen sin fondo)
import textImage from "../assets/img/logo-cenacolo-puerto-cancun.svg"; // cámbialo (png/webp/svg)

type Lang = "es" | "en";

type Seccion3Props = {
  lang?: Lang;
  onClickMenu?: () => void;
};

const Seccion3: React.FC<Seccion3Props> = ({ lang = "es", onClickMenu }) => {
  return (
    <section className="sec3" aria-label="Sección Puerto Cancún">
      {/* Video de fondo */}
      <video className="sec3__video" autoPlay muted loop playsInline preload="metadata">
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay oscuro (ligero) */}
      <div className="sec3__overlay" aria-hidden="true" />

      {/* Contenido */}
      <div className="sec3__content">
        <img
          className="sec3__textImg"
          src={textImage}
          alt="Cenacolo Puerto Cancún - Il Ristorante Italiano"
          draggable={false}
        />

        <button type="button" className="sec3__cta" onClick={onClickMenu}>
          {lang === "es" ? "Ver Menú" : "View Menu"}
        </button>
      </div>
    </section>
  );
};

export default Seccion3;

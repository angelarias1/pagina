import React from "react";
import "../Styles/Seccion1.css";

// ✅ VIDEO (importado)
import videoCenacolo from "../assets/img/Cenacolo-puerto-cancun.mp4"; // cámbialo a tu ruta real

type Seccion1Props = {
  title?: string;
};

const Seccion1: React.FC<Seccion1Props> = ({ title = "CONOCE CENACOLO LA ISLA" }) => {
  return (
    <section className="sec1" aria-label="Sección video">
      <div className="sec1__inner">
        <h2 className="sec1__title">{title}</h2>

        {/* adorno superior */}
        <div className="sec1__ornament" aria-hidden="true">
          <span className="sec1__line" />
          <span className="sec1__diamond" />
          <span className="sec1__line" />
        </div>

        {/* contenedor de video */}
        <div className="sec1__videoWrap">
          <video
            className="sec1__video"
            src={videoCenacolo}
            controls
            preload="metadata"
          />
        </div>

        {/* adorno inferior */}
        <div className="sec1__ornament sec1__ornament--bottom" aria-hidden="true">
          <span className="sec1__line" />
          <span className="sec1__diamond" />
          <span className="sec1__line" />
        </div>
      </div>
    </section>
  );
};

export default Seccion1;

import React from "react";
import "../Styles/Seccion6.css";

// ✅ VIDEO (importado)
import videoCenacolo from "../assets/img/Cenacolo-puerto-cancun.mp4";

type Seccion6Props = {
  title: string; // 👈 requerido
};

const Seccion6: React.FC<Seccion6Props> = ({ title }) => {
  return (
    <section className="sec6" aria-label="Sección video">
      <div className="sec6__inner">
        <h2 className="sec6__title">{title}</h2>

        {/* adorno superior */}
        <div className="sec6__ornament" aria-hidden="true">
          <span className="sec6__line" />
          <span className="sec6__diamond" />
          <span className="sec6__line" />
        </div>

        {/* contenedor de video */}
        <div className="sec6__videoWrap">
          <video
            className="sec6__video"
            src={videoCenacolo}
            controls
            preload="metadata"
          />
        </div>

        {/* adorno inferior */}
        <div className="sec6__ornament sec6__ornament--bottom" aria-hidden="true">
          <span className="sec6__line" />
          <span className="sec6__diamond" />
          <span className="sec6__line" />
        </div>
      </div>
    </section>
  );
};

export default Seccion6;

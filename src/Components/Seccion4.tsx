import React from "react";
import "../Styles/Seccion4.css";

// ✅ VIDEO (importado)
import videoCenacolo from "../assets/img/Cenacolo-puerto-cancun.mp4";

type Seccion4Props = {
  title: string; // 👈 ahora es requerido
};

const Seccion4: React.FC<Seccion4Props> = ({ title }) => {
  return (
    <section className="sec4" aria-label="Sección video">
      <div className="sec4__inner">
        <h2 className="sec4__title">{title}</h2>

        {/* adorno superior */}
        <div className="sec4__ornament" aria-hidden="true">
          <span className="sec4__line" />
          <span className="sec4__diamond" />
          <span className="sec4__line" />
        </div>

        {/* contenedor de video */}
        <div className="sec4__videoWrap">
          <video
            className="sec4__video"
            src={videoCenacolo}
            controls
            preload="metadata"
          />
        </div>

        {/* adorno inferior */}
        <div className="sec4__ornament sec4__ornament--bottom" aria-hidden="true">
          <span className="sec4__line" />
          <span className="sec4__diamond" />
          <span className="sec4__line" />
        </div>
      </div>
    </section>
  );
};

export default Seccion4;

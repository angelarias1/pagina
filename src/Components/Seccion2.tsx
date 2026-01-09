import React from "react";
import "../Styles/Seccion2.css";

// Separador (imagen)
import separador from "../assets/img/Separador.svg";

// Galería (todas webp)
import img1 from "../assets/img/imagen1.webp";
import img2 from "../assets/img/imagen2.webp";
import img3 from "../assets/img/imagen3.webp";
import img4 from "../assets/img/imagen4.webp";
import img5 from "../assets/img/imagen5.webp";
import img6 from "../assets/img/imagen6.webp";

const images = [img1, img2, img3, img4, img5, img6];

const Seccion2: React.FC = () => {
  return (
    <section className="sec2" aria-label="Galería Cenacolo">
      <div className="sec2__inner">
        {/* Separador superior */}
        <img
          src={separador}
          alt=""
          className="sec2__separator"
          aria-hidden="true"
        />

        {/* Grid de imágenes */}
        <div className="sec2__grid">
          {images.map((img, index) => (
            <div className="sec2__item" key={index}>
              <img src={img} alt={`Galería Cenacolo ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* Separador inferior */}
        <img
          src={separador}
          alt=""
          className="sec2__separator sec2__separator--bottom"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

export default Seccion2;

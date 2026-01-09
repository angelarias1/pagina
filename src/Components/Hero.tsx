import React from "react";
import "../Styles/Hero.css";

import bgHero from "../assets/img/imagen.jpg";
import logoTop from "../assets/img/logo-Cenacolo.svg";
import flagES from "../assets/img/bandera-espanol.png";
import flagEN from "../assets/img/bandera-ingles.png";
import heroTitle from "../assets/img/cenacolo-la-isla.svg";

export type Lang = "es" | "en";

type HeroProps = {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onClickMenu?: () => void;
  ctaLabel?: string; // opcional, para controlarlo desde App
};

const Hero: React.FC<HeroProps> = ({
  lang,
  onChangeLang,
  onClickMenu,
  ctaLabel,
}) => {
  return (
    <header className="hero">
      <div className="hero__topbar">
        <div className="hero__topbar-inner">
          <img
            className="hero__toplogo"
            src={logoTop}
            alt="Cenacolo - Il Ristorante Italiano"
            draggable={false}
          />
        </div>
      </div>

      <section className="hero__main" aria-label="Hero">
        <div
          className="hero__bg"
          style={{ backgroundImage: `url(${bgHero})` }}
          aria-hidden="true"
        />
        <div className="hero__overlay" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__flags">
            <button
              type="button"
              className={`hero__flagbtn ${lang === "es" ? "is-active" : ""}`}
              onClick={() => onChangeLang("es")}
              aria-label="Cambiar a español"
            >
              <img src={flagES} alt="Español" draggable={false} />
            </button>

            <button
              type="button"
              className={`hero__flagbtn ${lang === "en" ? "is-active" : ""}`}
              onClick={() => onChangeLang("en")}
              aria-label="Switch to English"
            >
              <img src={flagEN} alt="English" draggable={false} />
            </button>
          </div>

          <div className="hero__center">
            <img
              className="hero__title"
              src={heroTitle}
              alt="Cenacolo La Isla"
              draggable={false}
            />

            <button type="button" className="hero__cta" onClick={onClickMenu}>
              {ctaLabel ?? (lang === "es" ? "Ver Menú" : "View Menu")}
            </button>
          </div>
        </div>
      </section>
    </header>
  );
};

export default Hero;

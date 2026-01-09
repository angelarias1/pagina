import { useState } from "react";

import Hero from "./Components/Hero";
import Seccion1 from "./Components/Seccion1";
import Seccion2 from "./Components/Seccion2";
import Seccion3 from "./Components/Seccion3";
import Seccion4 from "./Components/Seccion4";
import Seccion5 from "./Components/Seccion5";
import Seccion6 from "./Components/Seccion6";

type Lang = "es" | "en";

const copy = {
  es: {
    heroCta: "Ver Menú",
    seccion1Title: "CONOCE CENACOLO LA ISLA",
    seccion4Title: "CONOCE CENACOLO PUERTO CANCÚN",
    seccion6Title: "EVENTOS",
  },
  en: {
    heroCta: "View Menu",
    seccion1Title: "DISCOVER CENACOLO LA ISLA",
    seccion4Title: "DISCOVER CENACOLO PUERTO CANCÚN",
    seccion6Title: "EVENTS",
  },
};


export default function App() {
  const [lang, setLang] = useState<Lang>("es");
  const t = copy[lang];

  return (
    <>
      <Hero
        lang={lang}
        onChangeLang={setLang}
        onClickMenu={() => {
          // Aquí luego lo conectamos al menú / scroll / ruta
          console.log("Menu click");
        }}
        ctaLabel={t.heroCta}
      />

      {/* Ejemplo: aquí ya puedes inyectar textos por idioma */}
      <Seccion1 title={t.seccion1Title} />

      <Seccion2 />
      <Seccion3 lang={lang} />
<Seccion4 title={t.seccion4Title} />
      <Seccion5 />
<Seccion6 title={t.seccion6Title} />
    </>
  );
}

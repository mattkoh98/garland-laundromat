import { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/LaundroWellLogo.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { markets, type MarketKey } from "@/lib/market";
import { storeStatus, useTexasClock } from "@/hooks/use-store-hours";

const LocationSelector = () => {
  const { language, setLanguage, getText } = useLanguage();
  const now = useTexasClock();

  useEffect(() => {
    document.title = "LaundroWell · Laundromats in San Antonio & Garland, TX";
  }, []);

  return (
    <div className="lw picker">
      <div className="wrap bar">
        <span className="logo"><img src={logo} alt="LaundroWell" /></span>
        <div className="seg" role="group" aria-label={getText("Language", "Idioma")}>
          <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          <button type="button" aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
        </div>
      </div>

      <main>
        <div className="wrap">
          <span className="eyebrow sky">{getText("Laundromats in Texas", "Lavanderías en Texas")}</span>
          <h1 className="cond">
            {getText("Pick your", "Elija su")} <span className="o">LaundroWell</span>
          </h1>
          <p className="lede">
            {getText(
              "Two neighborhood laundromats, open every day 7am–11pm. Choose yours for hours, specials and directions.",
              "Dos lavanderías de barrio, abiertas todos los días de 7am a 11pm. Elija la suya para ver horario, ofertas y cómo llegar."
            )}
          </p>

          <div className="pick">
            {(Object.keys(markets) as MarketKey[]).map((key) => {
              const m = markets[key];
              const status = storeStatus(m, now.minutes);
              return (
                <Link key={key} to={`/${key}`}>
                  <span className={`status${status.open ? "" : " is-closed"}`}>{getText(status.en, status.es)}</span>
                  <span className="cond city">{m.name}</span>
                  <span className="meta">
                    {m.addressLine1}, {m.addressLine2}
                    <br />
                    <b>{m.phoneDisplay}</b>
                  </span>
                  <span className="chip">{m.promo[language]}</span>
                  <span className="go">
                    <span>{getText(`Go to ${m.name}`, `Ir a ${m.name}`)}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default LocationSelector;

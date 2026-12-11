import { useEffect } from "react";
import { Link, Outlet, useLocation, useParams } from "react-router-dom";
import { Phone } from "lucide-react";
import LaundroWellLogo from "@/assets/LaundroWellLogo.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { directionsUrl, getMarketConfig, markets, type MarketKey } from "@/lib/market";
import { storeStatus, useTexasClock } from "@/hooks/use-store-hours";

/** Scroll to #hash targets after route changes (react-router doesn't), else to top. */
const useScrollToHash = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname, hash]);
};

const Layout = () => {
  const { language, setLanguage, getText } = useLanguage();
  const { market } = useParams();
  const { pathname, hash } = useLocation();
  const m = getMarketConfig(market);
  const basePath = `/${m.key}`;
  const now = useTexasClock();
  const status = storeStatus(m, now.minutes);

  useScrollToHash();

  useEffect(() => {
    document.title = `LaundroWell ${m.name} · Laundromat in ${m.cityState}`;
  }, [m.name, m.cityState]);

  const switchTo = (key: MarketKey) => pathname.replace(/^\/[^/]+/, `/${key}`) + hash;

  const nav = [
    { href: `${basePath}#services`, en: "Services", es: "Servicios" },
    { href: `${basePath}#machines`, en: "Machines", es: "Máquinas" },
    { href: `${basePath}#visit`, en: "Hours & location", es: "Horario y ubicación" },
    { href: `${basePath}#faq`, en: "FAQ", es: "Preguntas" },
  ];

  return (
    <div className="lw">
      <div className="util">
        <div className="wrap">
          <span className={`status${status.open ? "" : " is-closed"}`}>{getText(status.en, status.es)}</span>
          <div className="toggles">
            <div className="seg" role="group" aria-label={getText("Location", "Ubicación")}>
              {(Object.keys(markets) as MarketKey[]).map((key) => (
                <Link key={key} to={switchTo(key)} aria-current={key === m.key ? "true" : undefined}>
                  {markets[key].name}
                </Link>
              ))}
            </div>
            <div className="seg" role="group" aria-label={getText("Language", "Idioma")}>
              <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
              <button type="button" aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
            </div>
          </div>
        </div>
      </div>

      <header className="top">
        <div className="wrap">
          <Link className="logo" to={basePath}>
            <img src={LaundroWellLogo} alt={`LaundroWell ${m.name}`} />
          </Link>
          <nav className="main">
            {nav.map((item) => (
              <Link key={item.href} to={item.href}>{getText(item.en, item.es)}</Link>
            ))}
          </nav>
          <a className="btn btn-navy" href={`tel:${m.phoneHref}`}>
            <Phone strokeWidth={2.4} />
            {m.phoneDisplay}
          </a>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="wrap">
          <div className="grid">
            <div>
              <p className="big">Laundro<span>Well</span></p>
              <p>{getText("Neighborhood laundromats in San Antonio and Garland, Texas.", "Lavanderías de barrio en San Antonio y Garland, Texas.")}</p>
            </div>
            {(Object.keys(markets) as MarketKey[]).map((key) => {
              const loc = markets[key];
              return (
                <div key={key}>
                  <h4><Link to={`/${key}`}>{loc.name}</Link></h4>
                  {loc.addressLine1}<br />{loc.addressLine2}<br />
                  <a href={`tel:${loc.phoneHref}`}>{loc.phoneDisplay}</a>
                </div>
              );
            })}
          </div>
          <div className="fine">
            <span>© {new Date().getFullYear()} LaundroWell</span>
            <span style={{ display: "flex", gap: 20 }}>
              <Link to={`${basePath}/next-level-laundromat`}>{getText("Next Level machines", "Máquinas Next Level")}</Link>
              <Link to={`${basePath}/privacy-policy`}>{getText("Privacy policy", "Política de privacidad")}</Link>
            </span>
          </div>
        </div>
      </footer>

      <div className="mbar">
        <a className="btn btn-navy" href={`tel:${m.phoneHref}`}>{getText("Call", "Llamar")}</a>
        <a className="btn btn-orange" href={directionsUrl(m)} target="_blank" rel="noopener noreferrer">
          {getText("Directions", "Cómo llegar")}
        </a>
      </div>
    </div>
  );
};

export default Layout;

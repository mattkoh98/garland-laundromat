import { Link, useParams } from "react-router-dom";
import { Navigation } from "lucide-react";
import storefront from "@/assets/storefront.jpg";
import floor from "@/assets/floor.jpg";
import openingSpecial from "@/assets/opening-special-free-dry.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { directionsUrl, getMarketConfig, mapEmbedUrl } from "@/lib/market";
import { useTexasClock } from "@/hooks/use-store-hours";

const DAYS = [
  { key: "Mon", en: "Monday", es: "Lunes" },
  { key: "Tue", en: "Tuesday", es: "Martes" },
  { key: "Wed", en: "Wednesday", es: "Miércoles" },
  { key: "Thu", en: "Thursday", es: "Jueves" },
  { key: "Fri", en: "Friday", es: "Viernes" },
  { key: "Sat", en: "Saturday", es: "Sábado" },
  { key: "Sun", en: "Sunday", es: "Domingo" },
];

const Home = () => {
  const { language, getText } = useLanguage();
  const { market } = useParams();
  const m = getMarketConfig(market);
  const basePath = `/${m.key}`;
  const today = useTexasClock().day;
  const t = (b: { en: string; es: string }) => b[language];
  const directions = directionsUrl(m);

  const services = [
    {
      title: getText("Self-service", "Autoservicio"),
      sub: getText("Washers from small loads to 85 lb", "Desde cargas pequeñas hasta 85 lb"),
      body: getText(
        "Load up, tap your store card and go. Cycles for sanitizing, comforters and delicates.",
        "Cargue, pague con la tarjeta de la tienda y listo. Ciclos para desinfectar, edredones y ropa delicada."
      ),
      pill: getText("Walk in", "Sin cita"),
    },
    {
      title: getText("Wash & fold drop-off", "Lavado y doblado"),
      sub: getText("Ready within 24 hours", "Listo en 24 horas"),
      body: getText(
        "Drop it at the counter and we'll text you when it's ready. Tell us about allergies or special care and we'll follow it.",
        "Déjela en el mostrador y le enviamos un mensaje de texto cuando esté lista. Avísenos si tiene alergias o instrucciones especiales."
      ),
      pill: getText("Call for pricing", "Llame para precios"),
    },
    {
      title: getText("Regulars & businesses", "Clientes frecuentes"),
      sub: getText("Discounts on every service", "Descuentos en todos los servicios"),
      body: getText(
        "Coming every week, or washing for a salon, gym or restaurant? Ask in store about regular and commercial discounts.",
        "¿Viene cada semana o lava para un negocio? Pregunte en la tienda por descuentos para clientes frecuentes y comerciales."
      ),
      pill: getText("Ask in store", "Pregunte en tienda"),
    },
  ];

  const faqs = [
    {
      q: getText("Do I need quarters?", "¿Necesito monedas?"),
      a: getText(
        "No. The machines run on a store card, and you can pay with cash, credit or debit.",
        "No. Las máquinas funcionan con una tarjeta de la tienda. Puede pagar con efectivo, crédito o débito."
      ),
    },
    {
      q: getText("How big are the washers?", "¿Qué tan grandes son las lavadoras?"),
      a: getText(
        "Up to 85 lb washers and 55 lb dryers, big enough for king comforters and heavy blankets.",
        "Tenemos lavadoras de hasta 85 libras y secadoras de hasta 55 libras, suficientes para edredones y cobijas pesadas."
      ),
    },
    {
      q: getText("How do I know my drop-off is ready?", "¿Cómo sé cuándo está lista mi ropa?"),
      a: getText(
        "We give you an estimated time at the counter and send an automatic text when it's ready.",
        "Le damos una hora estimada al dejarla y le enviamos un mensaje de texto automáticamente cuando esté lista."
      ),
    },
    {
      q: getText("Do you pick up or deliver?", "¿Ofrecen recogida a domicilio?"),
      a: getText(
        "Not yet. Everything is in store: self-service and wash & fold drop-off.",
        "Todavía no. Todos los servicios son en la tienda: autoservicio y lavado y doblado."
      ),
    },
    {
      q: getText("Can you handle special garments?", "¿Pueden lavar prendas especiales?"),
      a: getText(
        "Yes, including delicates. Tell the attendant about any care instructions when you drop off.",
        "Sí, incluidas prendas delicadas. Díganos las instrucciones de cuidado al dejarlas."
      ),
    },
    {
      q: getText("What detergent do you use for drop-off?", "¿Qué detergente usan?"),
      a: getText(
        "Eco-friendly detergents that are gentle on sensitive skin. Tell us about allergies or a brand you prefer.",
        "Detergentes ecológicos y suaves con la piel sensible. Díganos si tiene alergias o una preferencia."
      ),
    },
    {
      q: getText("When is it least busy?", "¿Cuándo hay menos gente?"),
      a: getText(
        "Weekday mornings and early evenings. Saturday mornings and Sunday afternoons are the busiest.",
        "Entre semana por la mañana y temprano en la noche. Los sábados por la mañana y domingos por la tarde son los más llenos."
      ),
    },
    {
      q: getText("What if I'm not happy with my order?", "¿Y si no quedo satisfecho?"),
      a: getText(
        "Tell us within 24 hours and we'll rewash it free or refund you.",
        "Avísenos dentro de 24 horas y la volvemos a lavar gratis o le devolvemos el dinero."
      ),
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow sky">{getText(`Laundromat in ${m.cityState}`, `Lavandería en ${m.cityState}`)}</span>
            <h1 className="cond">
              {getText("Wash here.", "Lave aquí.")}
              <span className="o">{getText("Dry free.", "Seque gratis.")}</span>
            </h1>
            <p className="lede">
              {t(m.promo)}. {getText("New machines, always attended, no coins needed.", "Máquinas nuevas, siempre con encargado y sin monedas.")}
            </p>
            <div className="ctas">
              <a className="btn btn-orange" href={directions} target="_blank" rel="noopener noreferrer">
                <Navigation strokeWidth={2.4} />
                {getText("Get directions", "Cómo llegar")}
              </a>
              <Link className="btn btn-ghost" to={`${basePath}#visit`}>{getText("See hours", "Ver horario")}</Link>
            </div>
          </div>
          <div className="hero-photo">
            <img src={storefront} alt={getText("LaundroWell Washateria storefront at dusk", "Fachada de LaundroWell Washateria")} />
            <span className="photo-tag">{getText("Open every day, 7am–11pm", "Abierto todos los días, 7am–11pm")}</span>
            <div className="sticker">
              <div>
                <b>{getText("Free dry", "Secado gratis")}</b>
                <span>{getText("with your wash", "con su lavado")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="facts">
        <div className="wrap">
          <div className="fact"><b>85 lb</b><span>{getText("Largest washers", "Lavadoras más grandes")}</span></div>
          <div className="fact"><b>{getText("No coins", "Sin monedas")}</b><span>{getText("Store card, credit or debit", "Tarjeta de la tienda, crédito o débito")}</span></div>
          <div className="fact"><b>{getText("Attended", "Con encargado")}</b><span>{getText("Staff on the floor all day", "Personal en la tienda todo el día")}</span></div>
          <div className="fact"><b>7a–11p</b><span>{getText("Seven days a week", "Los 7 días de la semana")}</span></div>
        </div>
      </div>

      <section className="sec" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow blue">{getText("What we do", "Lo que hacemos")}</span>
              <h2 className="cond">
                {getText("Three ways", "Tres maneras")}
                <br />
                {getText("to get it done", "de lavar")}
              </h2>
            </div>
            <p>{getText("Do it yourself, leave it with us, or ask about rates for your business.", "Hágalo usted mismo, déjelo con nosotros, o pregunte por precios para su negocio.")}</p>
          </div>
          <div className="board">
            {services.map((s, i) => (
              <div className="row" key={i}>
                <div className="n">0{i + 1}</div>
                <h3>{s.title}<small>{s.sub}</small></h3>
                <p>{s.body}</p>
                <span className="pill">{s.pill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="machines" id="machines">
        <div className="grid">
          <div className="photo" role="img" aria-label={getText("Rows of LaundroWell washers and dryers", "Filas de lavadoras y secadoras")} style={{ backgroundImage: `url(${floor})` }} />
          <div className="copy">
            <span className="eyebrow sky">{getText("Next Level machines", "Máquinas Next Level")}</span>
            <h2 className="cond">
              {getText("Faster.", "Más rápido.")}
              <br />
              <span className="o">{getText("Cleaner.", "Más limpio.")}</span>
            </h2>
            <div className="spec">
              <div><b>85 lb</b><span>{getText("Washer capacity", "Capacidad de lavadora")}</span></div>
              <div><b>55 lb</b><span>{getText("Dryer capacity", "Capacidad de secadora")}</span></div>
            </div>
            <ul className="points">
              <li><span><b>{getText("High-spin washers.", "Lavadoras de alto centrifugado.")}</b> {getText("They pull out more water, dirt and soap residue.", "Sacan más agua, suciedad y residuos de jabón.")}</span></li>
              <li><span><b>{getText("Reversing dryers.", "Secadoras reversibles.")}</b> {getText("No balled-up sheets or damp spots, and a faster dry.", "Sin bolas de ropa ni manchas húmedas, y secan más rápido.")}</span></li>
              <li><span><b>{getText("More wash cycles.", "Más ciclos de lavado.")}</b> {getText("Pick the one your load needs:", "Elija el ciclo que necesita:")}</span></li>
            </ul>
            <ul className="cycles">
              <li>{getText("Sanitize", "Desinfectar")}</li>
              <li>{getText("Comforter", "Edredón")}</li>
              <li>{getText("Delicate", "Delicado")}</li>
            </ul>
            <Link className="text-link" to={`${basePath}/next-level-laundromat`}>
              {getText("See the in-store guides →", "Vea las guías de la tienda →")}
            </Link>
          </div>
        </div>
      </section>

      <section className="offer">
        <div className="wrap">
          <div className="card">
            <div className="copy">
              <span className="eyebrow blue">{t(m.promoLabel)}</span>
              <h2 className="cond">{t(m.promo)}</h2>
              <p className="note">{t(m.promoNote)}</p>
              <a className="btn btn-navy" href={directions} target="_blank" rel="noopener noreferrer">
                {getText("Come by today", "Visítenos hoy")}
              </a>
            </div>
            <div className="art">
              {m.key === "san-antonio" ? (
                <img src={openingSpecial} alt={getText("Grand opening mailer: free dry for wash customers", "Volante de gran apertura: secado gratis para clientes de lavado")} loading="lazy" />
              ) : (
                <img src={floor} alt={getText("Dryers at LaundroWell", "Secadoras en LaundroWell")} loading="lazy" style={{ aspectRatio: "4 / 3", objectFit: "cover" }} />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sec visit" id="visit" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow blue">{getText("Visit", "Visítenos")}</span>
              <h2 className="cond">{getText("Hours & location", "Horario y ubicación")}</h2>
            </div>
          </div>
          <div className="grid">
            <div className="panel">
              <span className="eyebrow blue">LaundroWell {m.name}</span>
              <div className="addr">{m.addressLine1}<br />{m.addressLine2}</div>
              <a className="phone" href={`tel:${m.phoneHref}`}>{m.phoneDisplay}</a>
              <table className="hours">
                <tbody>
                  {DAYS.map((d) => (
                    <tr key={d.key} className={d.key === today ? "is-today" : undefined}>
                      <td>
                        {getText(d.en, d.es)}
                        {d.key === today && <span className="today"> · {getText("today", "hoy")}</span>}
                      </td>
                      <td>7:00 AM – 11:00 PM</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="small">
                {getText("Last wash at", "Último lavado a las")} <b>{m.lastWash}</b>.{" "}
                {getText("Quietest on weekday mornings and early evenings.", "Menos gente entre semana por la mañana y temprano en la noche.")}
              </p>
              <div className="ctas" style={{ marginTop: 18 }}>
                <a className="btn btn-orange" href={directions} target="_blank" rel="noopener noreferrer">{getText("Get directions", "Cómo llegar")}</a>
                <a className="btn btn-navy" href={`tel:${m.phoneHref}`}>{getText("Call the store", "Llamar a la tienda")}</a>
              </div>
            </div>
            <div className="map">
              <iframe
                key={m.key}
                src={mapEmbedUrl(m)}
                title={getText(`Map of LaundroWell ${m.name}`, `Mapa de LaundroWell ${m.name}`)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sec faq" id="faq">
        <div className="wrap grid">
          <div>
            <span className="eyebrow blue">{getText("Good to know", "Preguntas frecuentes")}</span>
            <h2 className="cond big" style={{ margin: "10px 0 18px" }}>
              {getText("Before", "Antes de")}
              <br />
              {getText("you come", "venir")}
            </h2>
            <p className="small" style={{ fontSize: 16 }}>
              {getText("Anything else? Call", "¿Algo más? Llame al")}{" "}
              <a href={`tel:${m.phoneHref}`} style={{ fontWeight: 700, color: "var(--blue)" }}>{m.phoneDisplay}</a>.
            </p>
          </div>
          <div>
            {faqs.map((f, i) => (
              <details key={i} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

import { useLanguage } from "@/contexts/LanguageContext";
import { useParams } from "react-router-dom";
import { getMarketConfig } from "@/lib/market";

const PrivacyPolicy = () => {
  const { getText } = useLanguage();
  const { market } = useParams();
  const marketConfig = getMarketConfig(market);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow sky">LaundroWell</span>
          <h1 className="cond">{getText("Privacy policy", "Política de privacidad")}</h1>
        </div>
      </section>
      <section className="sec">
        <div className="wrap prose">
          <p>
            {getText(
              "We use your information only to provide laundry services, communicate about your orders, and improve our store experience. We do not sell your personal information.",
              "Usamos su información solo para proporcionar servicios de lavandería, comunicarnos sobre sus pedidos y mejorar la experiencia en nuestra tienda. No vendemos su información personal."
            )}
          </p>
          <p>
            {getText(
              `If you have any questions about how we handle your information, please contact us at the store or by phone at ${marketConfig.phoneDisplay}.`,
              `Si tiene preguntas sobre cómo manejamos su información, por favor contáctenos en la tienda o por teléfono al ${marketConfig.phoneDisplay}.`
            )}
          </p>
          <p className="small">{getText("Last updated: 2026", "Última actualización: 2026")}</p>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;

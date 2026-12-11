import { useLanguage } from "@/contexts/LanguageContext";
import BetterDry from "@/assets/Better Dry - Bilingual  (1).png";
import CleanerCloths from "@/assets/Cleaner Cloths - Bilingual  (1).png";
import Comforter from "@/assets/Comforter - Bilingual  (1).png";
import HowMayWeHelp from "@/assets/How May We Help You - Bilingual  (1).png";
import MoreWashOptions from "@/assets/More Wash Options - Bilingual  (1).png";

const posters = [
  { src: CleanerCloths, alt: "Cleaner clothes: our high-spin washers remove more water, dirt and soap residue" },
  { src: BetterDry, alt: "Better dry: reversing dryers prevent balling and damp spots" },
  { src: MoreWashOptions, alt: "More wash options: sanitize, comforter and delicate cycles" },
  { src: Comforter, alt: "Comforter cycle for comforters, duvets and heavy blankets" },
  { src: HowMayWeHelp, alt: "How may we help you? Our trained staff is here to help" },
];

const NextLevelLaundromat = () => {
  const { getText } = useLanguage();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow sky">{getText("In the store", "En la tienda")}</span>
          <h1 className="cond">{getText("Next Level machines", "Máquinas Next Level")}</h1>
          <p>
            {getText(
              "The bilingual guides on our walls, explaining what our washers and dryers do differently.",
              "Las guías bilingües de nuestras paredes, que explican lo que hacen diferente nuestras lavadoras y secadoras."
            )}
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap posters">
          {posters.map((p) => (
            <img key={p.alt} src={p.src} alt={p.alt} loading="lazy" />
          ))}
        </div>
      </section>
    </>
  );
};

export default NextLevelLaundromat;

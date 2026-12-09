import "../../styles/companies.css";

import accentureLogo from "../../assets/logos/Accenture Logo.png";
import byteDanceLogo from "../../assets/logos/ByteDance Logo.png";
import metaLogo from "../../assets/logos/Meta Logo.png";
import ncsLogo from "../../assets/logos/NCS Logo.png";
import maltemLogo from "../../assets/logos/Maltem Logo.png";
import dexianLogo from "../../assets/logos/Dexian Logo.png";
import capgeminiLogo from "../../assets/logos/Capgemini Logo.png";
import epamLogo from "../../assets/logos/EPAM Logo.png";
import ascensionLogo from "../../assets/logos/Ascension Logo.png";

const Companies = () => {
  const LOGOS = [
    {
      id: 1,
      src: accentureLogo,
      alt: "Accenture Logo",
    },
    {
      id: 2,
      src: byteDanceLogo,
      alt: "ByteDance Logo",
    },
    {
      id: 3,
      src: metaLogo,
      alt: "Meta Logo",
    },
    {
      id: 4,
      src: ncsLogo,
      alt: "NCS Logo",
    },
    {
      id: 5,
      src: maltemLogo,
      alt: "Maltem Logo",
    },
    {
      id: 6,
      src: dexianLogo,
      alt: "Dexian Logo",
    },
    {
      id: 7,
      src: capgeminiLogo,
      alt: "Capgemini Logo",
    },
    {
      id: 8,
      src: epamLogo,
      alt: "EPAM Logo",
    },
    {
      id: 9,
      src: ascensionLogo,
      alt: "Ascension Logo",
    },
  ];

  return (
    <section className="section--page">
      <div className="companies-container">
        <div className="company-logo-grid">
          {LOGOS.map((logo, index) => (
            <div key={index} className="company-logo-card">
              <img
                src={logo.src}
                alt={logo.alt || `Company Logo ${index + 1}`}
              />
            </div>
          ))}
        </div>
        <h5 id="companies-header">
          {">"}these are some of the companies that have taken an interest in my
          profile<span className="companies-cursor">_</span>
        </h5>
      </div>
    </section>
  );
};

export default Companies;

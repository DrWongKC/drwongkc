import "../../styles/companies.css";

const Companies = () => {
  const LOGOS = [
    {
      id: 1,
      // src: "src/assets/logos/Accenture Logo.png",
      src: "https://i.postimg.cc/3rn27hQ4/Accenture-Logo.png",
      alt: "Accenture Logo",
    },
    {
      id: 2,
      // src: "src/assets/logos/ByteDance Logo.png",
      src: "https://i.postimg.cc/nzVMwsrt/Byte-Dance-Logo.png",
      alt: "ByteDance Logo",
    },
    {
      id: 3,
      // src: "src/assets/logos/Meta Logo.png",
      src: "https://i.postimg.cc/W1ndm6pM/Meta-Logo.png",
      alt: "Meta Logo",
    },
    {
      id: 4,
      // src: "src/assets/logos/NCS Logo.png",
      src: "https://i.postimg.cc/d0ftn5b7/NCS-Logo.png",
      alt: "NCS Logo",
    },
    {
      id: 5,

      // src: "src/assets/logos/Maltem Logo.png",
      src: "https://i.postimg.cc/PqCdLmCf/Maltem-Logo.png",
      alt: "Maltem Logo",
    },
    {
      id: 6,
      // src: "src/assets/logos/Dexian Logo.png",
      src: "https://i.postimg.cc/P5xjcmz3/Dexian-Logo.png",
      alt: "Dexian Logo",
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
          {">"}and these are just some of the companies that have taken an
          interest in my profile<span className="companies-cursor">_</span>
        </h5>
      </div>
    </section>
  );
};

export default Companies;

import "../../styles/companies.css";

const Companies = () => {
  const LOGOS = [
    {
      id: 1,
      src: "src/assets/logos/Accenture Logo.png",
      alt: "Misty alpine peaks",
    },
    {
      id: 2,
      src: "src/assets/logos/ByteDance Logo.png",
      alt: "Minimalist concrete pavilion",
    },
    {
      id: 3,
      src: "src/assets/logos/Meta Logo.png",
      alt: "Nordic fjord landscape",
    },
    {
      id: 4,
      src: "src/assets/logos/Maltem Logo.png",
      alt: "Desert sand dunes at dusk",
    },
    {
      id: 5,
      src: "src/assets/logos/NCS Logo.png",
      alt: "Coastal ocean waves",
    },
    /* {
      id: 6,
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
      alt: "Sunlit forest canopy",
    }, */
  ];

  // Select the element to observe and type it as an HTMLElement
  const textElement = document.querySelector<HTMLElement>(
    ".companies-typing-text",
  );

  // Define the observer callback using the built-in IntersectionObserverCallback type
  const observerCallback: IntersectionObserverCallback = (
    entries,
    observer,
  ) => {
    entries.forEach((entry) => {
      // Check if the element has scrolled into view
      if (entry.isIntersecting) {
        // entry.target is typed as Element, which safely supports classList
        entry.target.classList.add("animate");

        // Stop observing once the animation has been triggered
        observer.unobserve(entry.target);
      }
    });
  };

  // Set up observer options using IntersectionObserverInit
  const observerOptions: IntersectionObserverInit = {
    root: null, // uses the viewport
    threshold: 0.5,
  };

  // Guard against null in case the element isn't on the page
  if (textElement) {
    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );
    observer.observe(textElement);
  }

  return (
    <section className="section--page">
      <div className="companies-container">
        <img
          src="src/assets/images/File Explorer.png"
          alt="Companies"
          className="companies-image"
        />

        <div className="companies-typing-container">
          <h3 className="companies-typing-text">
            These are some of the companies that have taken an interest in my
            profile
          </h3>
        </div>
        {/* <h2>Companies Who Have Taken an Interest</h2> */}
        {/* <div className="companies-padding">
          <div className="company-logo-grid">
            {LOGOS.map((logo, index) => (
              <div key={index} className="company-logo-card">
                <img
                  src={logo.src}
                  alt={logo.alt || `Gallery item ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Companies;

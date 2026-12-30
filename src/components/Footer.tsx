const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section id="wrapper--footer" className="section--page">
      <span
        className="footer-copyright"
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "0.9em",
        }}
      >
        ©
      </span>{" "}
      <span
        className="footer-date"
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "0.9em",
        }}
      >
        {currentYear}
      </span>{" "}
      <a
        href="https://drwongkc.github.io/drwongkc"
        id="wrapper--footer--project--name"
      >
        myDigitalResumeProject(📄)™
      </a>{" "}
      <span className="footer-slash">//</span> AI-Amplified building with ♥️ by
      ᴋᴀɪ(🛸)
      <span style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>™</span>
      {/* <span className="footer-cursor">|</span> <- uncomment to display cursor */}
    </section>
  );
};

export default Footer;

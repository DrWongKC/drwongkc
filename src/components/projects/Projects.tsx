const Projects = () => {
  return (
    <>
      {/* <h2 className="heading">Projects</h2> */}
      {/* <div id="projects-wrapper"> */}
      <h3 className="sub-heading">HiFiAsia.net</h3>
      <p>
        <strong>Current Project Status:</strong> Still in Development
        <br />
        <strong>AI-Amplified Development?</strong> Yes
      </p>
      <div>
        <img
          height="19"
          width="19"
          src="https://img.icons8.com/ios-filled/100/github.png"
          alt="GitHub"
          style={{
            transform: "translateY(4px)",
            backgroundColor: "white",
            borderRadius: "50%",
          }}
        />{" "}
        GitHub:{" "}
        <a
          href="https://github.com/DrWongKC/HiFiAsia.net"
          target="_blank"
          rel="noopener noreferrer"
        >
          HiFiAsia.net
        </a>
        <div className="project-iframe-frame">
          <div className="project-iframe-bar">
            <span className="project-iframe-dots" aria-hidden="true">
              <span className="project-iframe-dot" />
              <span className="project-iframe-dot" />
              <span className="project-iframe-dot" />
            </span>
            <span className="project-iframe-url">
              https://www.hifiasia.net/
            </span>
            <a
              className="project-iframe-link"
              href="https://www.hifiasia.net/"
              target="_blank"
              rel="noopener noreferrer"
            >
              open ↗
            </a>
          </div>
          <iframe
            className="project-iframe"
            src="https://www.hifiasia.net/"
            title="HiFiAsia.net"
            loading="eager"
            referrerPolicy="no-referrer"
          ></iframe>
        </div>
        <p className="foot-note">
          <em>
            AI and human expertise were used to develop this software product.
          </em>
        </p>
      </div>
      {/* <hr
        style={{
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
          borderBottom: "3.75px dashed #b8cfb3",
          marginLeft: "-25px",
          marginRight: "-25px",
        }}
      /> */}
      <p>
        <h3 className="sub-heading">Yishun.asia</h3>
        <p>
          <strong>Current Project Status:</strong> Still in Development
          <br />
          <strong>AI-Amplified Development?</strong> Yes
        </p>
        <img
          height="19"
          width="19"
          src="https://img.icons8.com/ios-filled/100/github.png"
          alt="GitHub"
          style={{
            transform: "translateY(4px)",
            backgroundColor: "white",
            borderRadius: "50%",
          }}
        />{" "}
        GitHub:{" "}
        <a
          href="https://github.com/DrWongKC/Yishun.asia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Yishun.asia
        </a>
        <br />
        <div className="project-iframe-frame">
          <div className="project-iframe-bar">
            <span className="project-iframe-dots" aria-hidden="true">
              <span className="project-iframe-dot" />
              <span className="project-iframe-dot" />
              <span className="project-iframe-dot" />
            </span>
            <span className="project-iframe-url">https://www.yishun.asia/</span>
            <a
              className="project-iframe-link"
              href="https://yishunasia.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              open ↗
            </a>
          </div>
          <iframe
            className="project-iframe"
            src="https://yishunasia.netlify.app/"
            title="Yishun.asia"
            loading="eager"
            referrerPolicy="no-referrer"
          ></iframe>
        </div>
        <p className="foot-note">
          <em>
            AI and human expertise were used to develop this software product.
          </em>
        </p>
      </p>
    </>
  );
};

export default Projects;

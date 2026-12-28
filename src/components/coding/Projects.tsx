const Projects = () => {
  return (
    <>
      <h2 className="heading">Active Projects</h2>
      <div id="projects-wrapper">
        <h3 className="sub-heading">Priority 1: HiFiAsia.net</h3>
        <p>
          <strong>Status:</strong> Still in Development
        </p>
        <p>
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
          <br />
          <iframe
            src="https://www.hifiasia.net/"
            title="HiFiAsia.net"
            width="100%"
            height="600"
            loading="eager"
            referrerPolicy="no-referrer"
          ></iframe>
          <p className="foot-note">
            <em>
              AI and human expertise were used to develop this software product.
            </em>
          </p>
        </p>
        <hr
          style={{
            borderTop: "none",
            borderLeft: "none",
            borderRight: "none",
            borderBottom: "3.75px dashed #b8cfb3",
            marginLeft: "-25px",
            marginRight: "-25px",
          }}
        />
        <p>
          <h3 className="sub-heading">Priority 2: Yishun.asia</h3>
          <p>
            <strong>Status:</strong> Still in Development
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
          <iframe
            src="https://yishunasia.netlify.app/"
            title="Yishun.asia"
            width="100%"
            height="600"
            loading="eager"
            referrerPolicy="no-referrer"
          ></iframe>
          <p className="foot-note">
            <em>
              AI and human expertise were used to develop this software product.
            </em>
          </p>
        </p>
      </div>
    </>
  );
};

export default Projects;
